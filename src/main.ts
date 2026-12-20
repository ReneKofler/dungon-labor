import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideRouter, RouterOutlet, withInMemoryScrolling, type UrlMatcher,
} from '@angular/router';
import { Expedition } from './expedition';
import { Manual } from './manual.component';

const expeditionRoutes: UrlMatcher = segments => {
  if (!segments.length) return { consumed: segments };
  if (segments.length === 1 && ['simulation', 'wuerfel'].includes(segments[0].path)) {
    return { consumed: segments };
  }
  return null;
};

@Component({
  selector: 'dungeon-app',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
class App {}

bootstrapApplication(App, {
  providers: [
    provideRouter([
      { path: 'anleitung', component: Manual, title: 'Dungeon-Labor · Spielanleitung' },
      { path: 'anleitung.html', component: Manual, title: 'Dungeon-Labor · Spielanleitung' },
      { path: 'index.html', redirectTo: '' },
      { matcher: expeditionRoutes, component: Expedition, title: 'Dungeon-Labor · Expedition' },
      { path: '**', redirectTo: '' },
    ], withInMemoryScrolling({ anchorScrolling: 'enabled' })),
  ],
}).catch(console.error);

if ('serviceWorker' in navigator && window.isSecureContext && window.top === window.self) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(error => {
      console.warn('Service Worker konnte nicht registriert werden.', error);
    });
  }, { once: true });
}
