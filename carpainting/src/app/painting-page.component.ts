import { Component, input } from '@angular/core';
import { sitePages, SiteLanguage, workshopDirections } from './site-pages';
import { paintingPhotoSizes, servicePhotos } from './studio-photos';

const copy = {
  sq: {
    heading: 'Ngjyrosje veturash në Suharekë',
    intro: 'Në punëtorinë tonë në Greikoc ngjyrosim panele të veçanta ose gjithë veturën. Trego çka dëshiron të ngjyrosësh dhe na dërgo një përshkrim të dëmit.',
    partial: 'Ngjyrosje e pjesshme',
    partialBody: 'Për një derë, parafangë ose panel tjetër, tregona ku është dëmtuar boja dhe nëse paneli është shtypur. Këto detaje na ndihmojnë të vlerësojmë çfarë përgatitjeje duhet para ngjyrosjes.',
    full: 'Ngjyrosje e plotë',
    fullBody: 'Për ngjyrosje të plotë, na trego gjendjen e bojës në të gjithë veturën dhe nëse dëshiron ta ruash ngjyrën apo ta ndryshosh. Mund ta shohim veturën në punëtori për ta përcaktuar punën.',
    quote: 'Çka ndikon në ofertë?',
    quoteBody: 'Numri i paneleve, gjendja e bojës, dëmtimet e karrocerisë dhe ngjyra e dëshiruar ndikojnë në punën e nevojshme. Në formular shkruaj markën, modelin, vitin dhe pjesët që duhen ngjyrosur. Nëse vjen nga një komunë tjetër, kontaktona para nisjes për të planifikuar vizitën.',
    action: 'Kërko ofertë',
    gallery: 'Shiko punët në galeri',
    directions: 'Udhëzime për në punëtori',
  },
  en: {
    heading: 'Car painting in Suharekë',
    intro: 'At our workshop in Greikoc, we repaint individual panels or the whole car. Tell us which parts you want painted and describe any damage.',
    partial: 'Partial repainting',
    partialBody: 'For a door, fender or other panel, tell us where the paint is damaged and whether the panel is dented. That helps us estimate the preparation needed before painting.',
    full: 'Full-body repainting',
    fullBody: 'For a full repaint, tell us about the condition of the paint across the car and whether you want to keep or change its color. We can inspect the car at the workshop to agree on the scope.',
    quote: 'What affects the quote?',
    quoteBody: 'The number of panels, paint condition, body damage and requested color affect how much work is needed. In the form, include the make, model, year and parts to be painted. If you’re coming from another municipality, contact us before travelling to plan your visit.',
    action: 'Request a quote',
    gallery: 'See work in the gallery',
    directions: 'Directions to the workshop',
  },
} as const;

@Component({
  selector: 'app-painting-page',
  template: `
    <main id="main-content" class="painting" tabindex="-1">
      <div class="lead">
        <div>
          <h1>{{ content.heading }}</h1>
          <p>{{ content.intro }}</p>
          <a class="quote" [href]="homeHref + '#contact'">{{ content.action }}</a>
        </div>
        <figure>
          <img [src]="photo.src" [attr.srcset]="photo.srcset" [sizes]="photoSizes"
               [width]="photo.width" [height]="photo.height" [alt]="photo.alt[language()]" fetchpriority="high">
          <figcaption class="scroll-reveal">{{ photo.caption[language()] }}</figcaption>
        </figure>
      </div>
      <div class="details">
        <section class="scroll-reveal"><h2>{{ content.partial }}</h2><p>{{ content.partialBody }}</p></section>
        <section class="scroll-reveal"><h2>{{ content.full }}</h2><p>{{ content.fullBody }}</p></section>
        <section class="scroll-reveal"><h2>{{ content.quote }}</h2><p>{{ content.quoteBody }}</p></section>
      </div>
      <div class="links scroll-reveal">
        <a [href]="homeHref + '#gallery'">{{ content.gallery }}</a>
        <a [href]="directions">{{ content.directions }}</a>
      </div>
    </main>
  `,
  styles: [`
    .painting { max-width: 1600px; margin: auto; padding: clamp(2.5rem, 6vw, 5rem) var(--gutter); }
    .lead { display: grid; grid-template-columns: .8fr 1fr; align-items: center; gap: clamp(2rem, 5vw, 5rem); }
    h1 { font-size: clamp(3.25rem, 7vw, 7rem); color: var(--accent); letter-spacing: -.025em; }
    h2 { font-size: 2rem; }
    .painting p { max-width: 58ch; color: var(--muted); margin-top: 1rem; }
    .quote { display: inline-block; margin-top: 1.4rem; padding: .75rem 1.2rem; background: var(--button); color: var(--button-ink); text-decoration: none; border-radius: 0; font-weight: 700; }
    img { display: block; width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; }
    .quote:focus-visible { box-shadow: inset 0 -3px currentColor; }
    figcaption { color: var(--muted); padding-top: .5rem; font-size: .875rem; }
    .details { margin-top: clamp(2rem, 5vw, 5rem); border-bottom: 1px solid var(--line); }
    .details section { display: grid; grid-template-columns: .8fr 1fr; gap: clamp(2rem, 5vw, 5rem); padding-block: 1.6rem; border-top: 1px solid var(--line); }
    .details p { margin-top: 0; }
    .links { display: flex; flex-wrap: wrap; gap: 1rem 1.5rem; margin-top: 2rem; color: var(--accent); }
    @media (max-width: 800px) { .lead, .details section { grid-template-columns: 1fr; } .details section { gap: .6rem; } }
  `],
})
export class PaintingPageComponent {
  readonly language = input.required<SiteLanguage>();
  readonly photo = servicePhotos.paint;
  readonly photoSizes = paintingPhotoSizes;
  readonly directions = workshopDirections;
  get content() { return copy[this.language()]; }
  get homeHref() { return sitePages.home[this.language()].path; }
}
