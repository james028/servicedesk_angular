import { InjectionToken } from '@angular/core';

import { environment } from '../../environments/environment.development';
import { AppConfig } from './app-config';

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG', {
  providedIn: 'root',
  factory: () => ({
    appName: environment.appName,
    apiBaseUrl: environment.apiBaseUrl,
    version: environment.version
  })
});
