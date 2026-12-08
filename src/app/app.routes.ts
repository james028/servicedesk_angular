import { Routes } from '@angular/router';

import { authGuard } from './core/auth/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'tickets'
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('../app/core/auth/routes/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'tickets',
        loadChildren: () =>
          import('./features/tickets/tickets.routes').then(
            m => m.TICKETS_ROUTES
          )
      }
    ]
  },
  // {
  //   path: 'forbidden',
  //   loadComponent: () =>
  //     import('./core/errors/pages/forbidden.page/forbidden.page').then(
  //       m => m.ForbiddenPage
  //     )
  // },
  // {
  //   path: '**',
  //   loadComponent: () =>
  //     import('./core/errors/pages/not-found.page/not-found.page').then(
  //       m => m.NotFoundPage
  //     )
  // }
];
