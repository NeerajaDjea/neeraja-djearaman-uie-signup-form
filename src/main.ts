import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { worker } from './mocks/browser';

worker
  .start({
    onUnhandledFrame: 'bypass',
    serviceWorker: {
      url: new URL('mockServiceWorker.js', document.baseURI).href,
    },
  })
  .then(() => bootstrapApplication(App, appConfig))
  .catch((err) => console.error(err));
