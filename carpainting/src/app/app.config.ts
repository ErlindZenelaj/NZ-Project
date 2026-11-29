import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import al from '../assets/i18n/al.json';
import en from '../assets/i18n/en.json';
import { routes } from './app.routes';

function initializeLanguage() {
  const translation = inject(TranslateService);
  translation.setTranslation('al', al);
  translation.setTranslation('en', en);
  translation.setDefaultLang('al');
  return translation.use('al');
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideAnimations(),
    importProvidersFrom(TranslateModule.forRoot()),
    provideAppInitializer(initializeLanguage),
  ]
};
