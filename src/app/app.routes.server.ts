import { RenderMode, ServerRoute } from '@angular/ssr';

// Sesja (tokeny + user) jest trzymana w localStorage, do którego serwer nie ma
// dostępu. Przy prerenderze/SSR authGuard nie widział tokenu i przy każdym
// odświeżeniu /tickets przekierowywał na login. Całą aplikację renderujemy
// więc po stronie klienta.
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];
