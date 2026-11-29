import { Routes } from '@angular/router';
import { SitePageComponent } from './site-page.component';
import { sitePages } from './site-pages';

export const indexableRoutes = Object.entries(sitePages).flatMap(([page, variants]) =>
  Object.entries(variants).map(([language, details]) => ({
    path: details.path.replace(/^\/|\/$/g, ''),
    component: SitePageComponent,
    data: { page, language },
  }))
);

export const routes: Routes = [
  ...indexableRoutes,
  { path: '**', component: SitePageComponent, data: { language: 'sq' } },
];
