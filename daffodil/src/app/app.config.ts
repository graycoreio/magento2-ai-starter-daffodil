import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideExternalRouter } from '@daffodil/external-router';
import { provideMagentoDriver } from '@daffodil/driver/magento/2.4.7';
import { provideDaffProductMagentoDriver } from '@daffodil/product/driver/magento/2.4.7';
import { provideDaffNavigationMagentoDriver } from '@daffodil/navigation/driver/magento/2.4.7';
import { provideDaffExternalRouterMagentoDriver } from '@daffodil/external-router/driver/magento/2.4.3';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideExternalRouter(),
    provideMagentoDriver({
      uri: '/graphql',
    }),
    provideDaffProductMagentoDriver(),
    provideDaffNavigationMagentoDriver(),
    provideDaffExternalRouterMagentoDriver(),
  ],
};
