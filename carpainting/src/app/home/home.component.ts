import { sitePages, workshopDirections } from '../site-pages';
import { Component, ElementRef, ViewChild, inject, input } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ContactformComponent } from '../contactform/contactform.component';
import { StudioSceneComponent } from '../studio-scene/studio-scene.component';
import { comparisonPairs, galleryPhotos, heroPhoto, heroPhotoSizes, servicePhotos } from '../studio-photos';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [TranslateModule, ContactformComponent, StudioSceneComponent],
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
    '(max-width: 520px) 89vw, (max-width: 700px) 43vw, (max-width: 1600px) 51vw, 820px',
    '(max-width: 520px) 89vw, (max-width: 700px) 43vw, (max-width: 1600px) 36vw, 580px',
    '(max-width: 520px) 89vw, (max-width: 700px) 43vw, (max-width: 1600px) 28vw, 450px',
  ];
  readonly pairs = comparisonPairs;
  readonly services = [
    { key: 'paint', title: 'painting.layout_1.paint', photo: servicePhotos.paint },
    { key: 'polish', title: 'painting.layout_2.paint', photo: servicePhotos.polish },
    { key: 'repair', title: 'painting.layout_3.paint', photo: servicePhotos.repair }
  ];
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

  openPhoto(index: number, opener: HTMLElement) {
    this.opener = opener;
    this.activePhoto = index;
    this.viewing = true;
    const dialog = this.viewer.nativeElement;
    dialog.showModal();
    requestAnimationFrame(() => {
      if (dialog.open && !dialog.contains(dialog.ownerDocument.activeElement)) {
        this.viewerClose.nativeElement.focus({ preventScroll: true });
      }
    });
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
