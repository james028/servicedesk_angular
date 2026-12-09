import { computed, Injectable, signal } from '@angular/core';
import { initialTicketFilters, TicketFilters } from '../model/ticket-filters';
import { Ticket } from '../model/ticket.model';
import { ApiPage } from '../../../shared/models/api-page.model';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

@Injectable({ providedIn: 'root' })
export class TicketsStore {
  readonly tickets = signal<Ticket[]>([]);

  readonly totalCount = signal<number>(0);
  readonly filters = signal<TicketFilters>(initialTicketFilters);

  readonly status = signal<LoadStatus>('idle');
  readonly error = signal<string | null>(null);

  readonly isEmpty = computed(() => {
    return this.status() === 'success' && this.tickets().length === 0;
  });

  setFilters(filters: TicketFilters) {
    const resetPage = !('page' in filters);

    this.filters.update((filter) => {
      return {
        ...filter,
        ...filters,
        ...(resetPage ? { page: 1 } : {}),
      };
    });
  }

  setLoading() {
    this.status.set('loading');
    this.error.set(null);
  }

  setPage(page: ApiPage<Ticket>) {
    this.tickets.set(page.items);
    this.totalCount.set(page.totalCount);
    this.status.set('success');
  }

  setError(message: string) {
    this.error.set(message);
    this.status.set('error');
  }

  replaceTicket(updatedTicket: Ticket) {
    this.tickets.update((tic) => {
      return tic.map((t) => {
        if (t.id === updatedTicket.id) {
          return updatedTicket;
        } else {
          return t;
        }
      });
    });
  }
}
