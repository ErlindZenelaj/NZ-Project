import { sitePages, workshopDirections } from '../site-pages';
import { NgTemplateOutlet } from '@angular/common';
import { afterNextRender, Component, DestroyRef, ElementRef, HostListener, QueryList, ViewChild, ViewChildren, inject, input, signal } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ContactformComponent } from '../contactform/contactform.component';
import { StudioSceneComponent } from '../studio-scene/studio-scene.component';
import { comparisonPairs, galleryPhotos, heroPhoto, heroPhotoSizes, servicePhotos } from '../studio-photos';

@Component({
  selector: 'app-home',
  host: { '[class.service-preview]': 'servicePreview()' },
  standalone: true,
  imports: [NgTemplateOutlet, TranslateModule, ContactformComponent, StudioSceneComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private readonly translation = inject(TranslateService);
  readonly homeHref = input('/');
  readonly directions = workshopDirections;
  readonly paintingPages = sitePages.paint;
  readonly heroPhoto = heroPhoto;
  readonly heroPhotoSizes = heroPhotoSizes;
  readonly gallery = galleryPhotos;
  readonly gallerySizes = [
    '(max-width: 400px) calc(100vw - 32px), (max-width: 700px) 92vw, (max-width: 1600px) 61vw, 971px',
    '(max-width: 400px) calc(100vw - 32px), (max-width: 700px) 92vw, (max-width: 1600px) 30vw, 483px',
  ];
  readonly pairs = comparisonPairs;
  readonly services = [
    { key: 'paint', title: 'painting.layout_1.paint', photo: servicePhotos.paint },
    { key: 'polish', title: 'painting.layout_2.paint', photo: servicePhotos.polish },
    { key: 'repair', title: 'painting.layout_3.paint', photo: servicePhotos.repair },
  ];
  readonly activeService = signal(0);
  readonly servicePreview = signal(false);
  @ViewChild('jobSheet', { static: true }) private jobSheet!: ElementRef<HTMLElement>;
  @ViewChildren('serviceStop', { read: ElementRef }) private serviceStops!: QueryList<ElementRef<HTMLElement>>;

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const desktop = window.matchMedia('(min-width: 801px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)');
      let frame = 0;
      const updateLayout = () => {
        this.servicePreview.set(desktop.matches);
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          const anchor = window.location.hash.slice(1);
          if (this.services.some(service => anchor === 'service-' + service.key)) {
            document.getElementById(anchor)?.scrollIntoView();
          }
          this.updateServicePreview();
        });
      };
      updateLayout();
      desktop.addEventListener('change', updateLayout);
      destroy.onDestroy(() => {
        window.cancelAnimationFrame(frame);
        desktop.removeEventListener('change', updateLayout);
      });
    });
  }

  @HostListener('document:scroll')
  @HostListener('window:resize')
  updateServicePreview() {
    if (!this.servicePreview()) return;

    const line = parseFloat(getComputedStyle(this.jobSheet.nativeElement).top) + 1;
    let active = 0;
    // Each topic takes over when its scroll stop reaches the pinned panel.
    for (const [index, stop] of this.serviceStops.toArray().entries()) {
      if (stop.nativeElement.getBoundingClientRect().top > line) break;
      active = index;
    }
    this.activeService.set(active);
  }

  pairIndex = 0;
  split = 50;
  activePhoto = 0;
  viewing = false;
  @ViewChild('viewer', { static: true }) private viewer!: ElementRef<HTMLDialogElement>;
  @ViewChild('viewerClose', { static: true }) private viewerClose!: ElementRef<HTMLButtonElement>;
  private opener?: HTMLElement;

  get lang(): 'sq' | 'en' { return this.translation.currentLang === 'en' ? 'en' : 'sq'; }

  selectPair(index: number) {
    this.pairIndex = index;
    this.split = 50;
  }

  openPhoto(event: MouseEvent, index: number, opener: HTMLElement) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    this.opener = opener;
    this.activePhoto = index;
    this.viewing = true;
    this.viewer.nativeElement.showModal();
    this.viewerClose.nativeElement.focus({ preventScroll: true });
  }

  closePhoto() { this.viewer.nativeElement.close(); }

  restoreFocus() {
    this.viewing = false;
    this.opener?.focus({ preventScroll: true });
  }

  movePhoto(delta: number) {
    this.activePhoto = (this.activePhoto + delta + this.gallery.length) % this.gallery.length;
  }
}
