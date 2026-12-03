import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { ApplicationConfig, Injectable, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  BaseRouteReuseStrategy,
  provideRouter,
  RouteReuseStrategy,
  withRouterConfig,
} from '@angular/router';
import { routes } from './app.routes';

@Injectable()
class PrototypeHashLocationStrategy extends HashLocationStrategy {
  override path(includeHash = false): string {
    const path = super.path(includeHash);
    return path && !path.startsWith('/') ? '/' + path : path;
  }

  // Mantém endereços como #inicio e usa /inicio internamente no Router.
  override prepareExternalUrl(url: string): string {
    return super.prepareExternalUrl(url).replace(/^#\//, '#');
  }
}

@Injectable()
class RestartScreenStrategy extends BaseRouteReuseStrategy {
  override shouldReuseRoute(): boolean {
    return false;
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withRouterConfig({ onSameUrlNavigation: 'reload' })),
    { provide: LocationStrategy, useClass: PrototypeHashLocationStrategy },
    { provide: RouteReuseStrategy, useClass: RestartScreenStrategy },
  ],
};
