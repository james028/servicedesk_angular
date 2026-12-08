import 'zone.js';

import { bootstrapApplication } from '@angular/platform-browser';

import { App } from './app/app';
import { appConfig } from './app/app.config';
// import { environment } from './app/environments/environment.development';
// import { worker } from './mocks/browser';
import { isDevMode } from '@angular/core';

async function bootstrap() {
  // if ('useMocks' in environment && environment.useMocks) {
  //   await worker.start();
  // }
  if (isDevMode()) {
    const { worker } = await import('./mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  }


  await bootstrapApplication(App, appConfig);
}

bootstrap();
