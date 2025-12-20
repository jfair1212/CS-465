import { ApplicationConfig, provideBrowserGlobalErrorListeners, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, HttpClientModule, HttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { authInterceptProvider } from './utils/jwt-interceptor';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    authInterceptProvider,
    importProvidersFrom(HttpClientModule),
    provideHttpClient()
  ]
};
