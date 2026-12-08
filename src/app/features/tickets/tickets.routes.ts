import { Routes } from '@angular/router';

export const TICKETS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../tickets/pages/ticket-list-page').then(
        m => m.TicketListPage
      )
  }
];
