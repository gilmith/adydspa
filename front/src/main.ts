import { bootstrapApplication } from '@angular/platform-browser';
// Bootstrap JS (sin jQuery): registra los plugins y habilita data-bs-dismiss/data-bs-toggle.
import 'bootstrap';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
