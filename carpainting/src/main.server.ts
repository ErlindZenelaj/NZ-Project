import { mergeApplicationConfig } from '@angular/core';
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering, RenderMode, withRoutes } from '@angular/ssr';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { indexableRoutes } from './app/app.routes';

const serverConfig = mergeApplicationConfig(appConfig, {
  providers: [provideServerRendering(withRoutes([
    ...indexableRoutes.map(({ path }) => ({ path, renderMode: RenderMode.Prerender } as const)),
    { path: '**', renderMode: RenderMode.Client, status: 404 },
  ]))],
});

export default (context: BootstrapContext) => bootstrapApplication(AppComponent, serverConfig, context);
