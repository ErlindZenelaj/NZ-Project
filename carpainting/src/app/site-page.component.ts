import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './home/home.component';
import { NavbarComponent } from './navbar/navbar.component';
import { PaintingPageComponent } from './painting-page.component';
import {
  businessName, siteOrigin, sitePages, SiteLanguage, SitePage, workshopLocation, workshopMap, workshopPhone,
} from './site-pages';
import { heroPhoto, heroPhotoSizes, paintingPhotoSizes, servicePhotos, StudioPhoto } from './studio-photos';

@Component({
  selector: 'app-site-page',
  styleUrl: './app.component.scss',
  imports: [TranslateModule, NavbarComponent, FooterComponent, HomeComponent, PaintingPageComponent],
  template: `
    @if (pageHref) {
      <a class="skip-link" [href]="pageHref + '#main-content'">{{ 'studio.skip' | translate }}</a>
    }
    <div id="home"><app-navbar [homeHref]="homeHref" [otherLanguageHref]="otherLanguageHref" /></div>
    @switch (page) {
      @case ('home') {
        @defer (on immediate; hydrate on immediate) {
          <app-home [homeHref]="homeHref" />
        }
      }
      @case ('paint') { <app-painting-page [language]="language" /> }
      @default {
        <main id="main-content" class="missing" tabindex="-1">
          <h1>Faqja nuk u gjet</h1>
          <a href="/">Ballina</a> · <a href="/en/" lang="en">English homepage</a>
        </main>
      }
    }
    <app-footer [homeHref]="homeHref" />
  `,
  styles: [`.missing { padding: 4rem var(--gutter); } .missing h1 { margin-bottom: 1rem; }`],
})
export class SitePageComponent {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly data = inject(ActivatedRoute).snapshot.data;
  readonly page = this.data['page'] as SitePage | undefined;
  readonly language = this.data['language'] as SiteLanguage;
  readonly homeHref = sitePages.home[this.language].path;
  readonly pageHref = this.page ? sitePages[this.page][this.language].path : undefined;
  readonly otherLanguageHref = sitePages[this.page ?? 'home'][this.language === 'sq' ? 'en' : 'sq'].path;

  constructor() {
    inject(TranslateService).use(this.language === 'sq' ? 'al' : 'en');
    this.document.documentElement.lang = this.language;
    if (!this.page) {
      this.title.setTitle('Faqja nuk u gjet | Naseri');
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
      return;
    }

    const variants = sitePages[this.page];
    const { path, title, description } = variants[this.language];
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: siteOrigin + path });
    this.meta.updateTag({ property: 'og:locale', content: this.language === 'sq' ? 'sq_XK' : 'en' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    this.addLink('canonical', path);
    this.addLink('alternate', variants.sq.path, 'sq');
    this.addLink('alternate', variants.en.path, 'en');
    this.addLink('alternate', variants.sq.path, 'x-default');

    if (this.page === 'home') {
      this.addImagePreload(heroPhoto, heroPhotoSizes);
      this.addBusinessSchema();
    } else {
      this.addImagePreload(servicePhotos.paint, paintingPhotoSizes);
    }
  }

  private addImagePreload(photo: StudioPhoto, sizes: string) {
    const link = this.document.getElementById('page-photo-preload') ?? this.document.createElement('link');
    link.id = 'page-photo-preload';
    link.setAttribute('rel', 'preload');
    link.setAttribute('as', 'image');
    link.setAttribute('type', 'image/webp');
    link.setAttribute('fetchpriority', 'high');
    link.setAttribute('imagesrcset', photo.srcset);
    link.setAttribute('imagesizes', sizes);
    this.document.head.appendChild(link);
  }

  private addLink(rel: string, path: string, language?: string) {
    const selector = language ? `link[rel="${rel}"][hreflang="${language}"]` : `link[rel="${rel}"]`;
    const link = this.document.head.querySelector(selector) ?? this.document.createElement('link');
    link.setAttribute('rel', rel);
    link.setAttribute('href', siteOrigin + path);
    if (language) link.setAttribute('hreflang', language);
    this.document.head.appendChild(link);
  }

  private addBusinessSchema() {
    const script = this.document.getElementById('naseri-business') ?? this.document.createElement('script');
    script.id = 'naseri-business';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'AutoBodyShop',
      '@id': siteOrigin + '/#workshop',
      name: businessName,
      url: siteOrigin + '/',
      image: siteOrigin + '/assets/studio/photos/workshop-exterior-1240.webp',
      logo: siteOrigin + '/favicon.png',
      telephone: workshopPhone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: workshopLocation,
        addressCountry: 'XK',
      },
      hasMap: workshopMap,
    });
    this.document.head.appendChild(script);
  }
}
