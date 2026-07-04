import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

(window as any).global = window;
(window as any).process = { env: {} };

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));