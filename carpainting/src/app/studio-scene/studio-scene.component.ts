import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Input, OnDestroy, ViewChild, inject, signal } from '@angular/core';
import type { createScene, Finish } from './scene-renderer';

const studioDirectory = 'assets/studio/';
const fullTurn = Math.PI * 2;

@Component({
  selector: 'app-studio-scene',
  standalone: true,
  templateUrl: './studio-scene.component.html',
  styleUrl: './studio-scene.component.scss'
})
export class StudioSceneComponent implements AfterViewInit, OnDestroy {
  @Input() kind: 'car' | 'panel' = 'car';
  @Input() english = false;
  @ViewChild('viewport') private viewport!: ElementRef<HTMLDivElement>;
  @ViewChild('canvas') private canvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('explore') private explore?: ElementRef<HTMLButtonElement>;

  readonly mode = signal<'static' | 'loading' | 'ready' | 'unavailable'>('static');
  readonly finish = signal<Finish>('graphite');
  readonly degrees = signal(0);
  readonly swatches = [
    { id: 'graphite', en: 'Metallic graphite', al: 'Grafit metalik', color: '#525b66' },
    { id: 'pearl', en: 'Pearl white', al: 'E bardhë perle', color: '#dedbd1' },
    { id: 'copper', en: 'Satin copper', al: 'Bakër saten', color: '#a76750' }
  ] as const;

  private readonly changeDetector = inject(ChangeDetectorRef);
  private renderer?: ReturnType<typeof createScene>;
  private visibility?: IntersectionObserver;
  private size?: ResizeObserver;
  private motion?: MediaQueryList;
  private request?: AbortController;
  private frame = 0;
  private visible = false;
  private autoAttempted = false;
  private sweepTime = -1;
  private drag?: { id: number; x: number };
  private angle = 0;

  get panel() { return this.kind === 'panel'; }
  get stem() { return studioDirectory + (this.panel ? 'panel-' + this.finish() : 'fastback'); }
  get poster() { return this.stem + (this.panel ? '-768.webp' : '-1280.webp'); }
  get sources() {
    const [small, large] = this.panel ? [384, 768] : [640, 1280];
    return this.stem + '-' + small + '.webp ' + small + 'w, ' + this.poster + ' ' + large + 'w';
  }
  get description() {
    if (!this.panel) return this.english ? 'Illustration of a silver fastback in three-quarter studio light' : 'Ilustrim i një veture të argjendtë të ndriçuar në studio, parë pjerrtas nga përpara';
    const option = this.swatches.find(s => s.id === this.finish())!;
    return this.english ? 'Illustrative body panel in ' + option.en.toLowerCase() : 'Ilustrim i detalit të karrocerisë me përfundim ' + option.al.toLowerCase();
  }

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    document.addEventListener('visibilitychange', this.refresh);
    this.motion.addEventListener('change', this.refresh);
    if ('ResizeObserver' in window) {
      this.size = new ResizeObserver(this.refresh);
      this.size.observe(this.viewport.nativeElement);
    }
    if ('IntersectionObserver' in window) {
      this.visibility = new IntersectionObserver(entries => {
        this.visible = Boolean(entries[0]?.isIntersecting);
        this.refresh();
        if (!this.visible || this.autoAttempted || this.panel) return;
        this.autoAttempted = true;
        if (!this.motion?.matches && window.matchMedia('(min-width: 960px) and (hover: hover) and (pointer: fine)').matches) {
          // Decode the critical poster before fetching the optional model.
          const poster = this.viewport.nativeElement.querySelector('img');
          void poster?.decode().then(() => {
            if (this.visible && this.mode() === 'static' && !this.motion?.matches) void this.activate();
          }).catch(() => { });
        }
      });
      this.visibility.observe(this.viewport.nativeElement);
    } else {
      this.visible = true;
    }
  }

  async activate(userInitiated = false) {
    if (this.mode() !== 'static') return;
    this.autoAttempted = true;
    this.mode.set('loading');
    const request = new AbortController();
    this.request = request;
    try {
      const [runtime, response] = await Promise.all([
        import('./scene-renderer'),
        fetch(studioDirectory + (this.panel ? 'panel' : 'fastback') + '.glb', { signal: request.signal })
      ]);
      if (!response.ok) throw new Error('Model unavailable');
      const data = await response.arrayBuffer();
      if (request.signal.aborted) return;
      this.renderer = runtime.createScene(this.canvas.nativeElement, data, this.panel);
      this.angle = this.panel ? .23 : .70;
      this.degrees.set(0);
      this.sweepTime = this.motion?.matches ? -1 : performance.now();
      this.mode.set('ready');
      this.refresh();
      if (userInitiated) {
        this.changeDetector.detectChanges();
        this.canvas.nativeElement.focus({ preventScroll: true });
      }
    } catch {
      if (!request.signal.aborted) this.unavailable(userInitiated);
    }
  }

  choose(id: Finish) {
    this.finish.set(id);
    this.refresh();
  }

  turn(delta: number) {
    if (this.mode() !== 'ready') return;
    this.angle = (this.angle + delta) % fullTurn;
    const initial = this.panel ? .23 : .70;
    this.degrees.set((Math.round((this.angle - initial) * 180 / Math.PI) % 360 + 360) % 360);
    this.refresh();
  }

  key(event: KeyboardEvent) {
    switch (event.key) {
      case 'ArrowLeft': case 'ArrowDown': this.turn(-Math.PI / 18); break;
      case 'ArrowRight': case 'ArrowUp': this.turn(Math.PI / 18); break;
      case 'Home': this.turn((this.panel ? .23 : .70) - this.angle); break;
      case 'End': this.turn((this.panel ? .23 : .70) - this.angle - Math.PI / 180); break;
      default: return;
    }
    event.preventDefault();
  }

  pointerDown(event: PointerEvent) {
    if (this.mode() !== 'ready' || !event.isPrimary || event.button !== 0) return;
    this.canvas.nativeElement.setPointerCapture(event.pointerId);
    this.drag = { id: event.pointerId, x: event.clientX };
  }
  pointerMove(event: PointerEvent) {
    if (this.drag?.id !== event.pointerId) return;
    this.turn((event.clientX - this.drag.x) * .012);
    this.drag.x = event.clientX;
  }
  pointerEnd() { this.drag = undefined; }

  staticView() {
    this.release();
    this.mode.set('static');
    this.changeDetector.detectChanges();
    this.explore?.nativeElement.focus({ preventScroll: true });
  }

  unavailable(restoreFocus = false) {
    this.release();
    this.mode.set('unavailable');
    if (restoreFocus) this.viewport.nativeElement.focus({ preventScroll: true });
  }

  private refresh = () => {
    cancelAnimationFrame(this.frame);
    if (!this.visible || document.hidden || !this.renderer) return;
    if (this.motion?.matches) this.sweepTime = -1;
    this.frame = requestAnimationFrame(this.draw);
  };

  private draw = (now: number) => {
    if (!this.renderer || !this.visible || document.hidden) return;
    const canvas = this.canvas.nativeElement;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width; canvas.height = height;
    }
    const progress = this.sweepTime < 0 ? 1 : Math.min(1, (now - this.sweepTime) / 1400);
    this.renderer.draw(this.angle, this.finish(), progress < 1 ? -1.15 + 2.3 * progress : 3);
    if (progress < 1) this.frame = requestAnimationFrame(this.draw);
  };

  private release() {
    this.request?.abort();
    cancelAnimationFrame(this.frame);
    this.renderer?.dispose();
    this.renderer = undefined;
    this.drag = undefined;
  }
  ngOnDestroy() {
    if (typeof window === 'undefined') return;
    this.release();
    this.visibility?.disconnect();
    this.size?.disconnect();
    this.motion?.removeEventListener('change', this.refresh);
    if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', this.refresh);
  }
}
