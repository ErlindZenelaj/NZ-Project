import { afterNextRender, ChangeDetectorRef, Component, ElementRef, HostListener, inject, input } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly language = inject(TranslateService);
  readonly homeHref = input('/');
  readonly otherLanguageHref = input('/en/');
  readonly links = ['Home', 'Work', 'Gallery', 'Contact'];
  menuOpen = false;
  light = true;

  constructor() {
    afterNextRender(() => {
      try {
        this.light = localStorage.getItem('naseri-theme') !== 'dark';
      } catch { /* Browser storage may be unavailable. */ }
      this.applyTheme();
      this.changeDetector.markForCheck();
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  @HostListener('document:click', ['$event'])
  dismissOutside(event: MouseEvent) {
    if (this.menuOpen && event.target instanceof Node && !this.host.nativeElement.contains(event.target)) {
      this.dismissMenu();
    }
  }

  dismissMenu() {
    this.menuOpen = false;
  }

  toggleTheme() {
    this.light = !this.light;
    this.applyTheme();
    this.save('theme', this.light ? 'light' : 'dark');
  }

  @HostListener('document:keydown.escape')
  closeMenu() {
    if (this.menuOpen) {
      this.menuOpen = false;
      document.getElementById('menu-toggle')?.focus();
    }
  }

  private applyTheme() {
    document.documentElement.dataset['theme'] = this.light ? 'light' : 'dark';
  }

  private save(key: string, value: string) {
    try { localStorage.setItem('naseri-' + key, value); } catch { /* Optional persistence. */ }
  }
}
