import { inject, Injectable } from '@angular/core';
import { TicketsApiService } from './tickets-api.service';
import { TicketsStore } from './tickets.store';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, map, switchMap, tap } from 'rxjs';
import { toTicketPage } from './tickets.mappers';

@Injectable({ providedIn: 'root' })
export class TicketsFacade {
  private api = inject(TicketsApiService);
  private store = inject(TicketsStore);

  readonly tickets = this.store.tickets;
  readonly totalCount = this.store.totalCount;
  readonly filters = this.store.filters;
  readonly status = this.store.status;
  readonly error = this.store.error;
  readonly isEmpty = this.store.isEmpty;

  filters$ = toObservable(this.filters);

  constructor() {
    // console.log(this.filters, 'bb');
    // this.filters$.pipe(distinctUntilChanged(), take(1)).subscribe((tickets) => {
    //   console.log(tickets, 'aa');
    // });

    this.filters$
      .pipe(
        tap(() => this.store.setLoading()),
        switchMap((value) =>
          this.api.getTickets(value).pipe(
            map(toTicketPage),
            catchError(() => {
              this.store.setError('Nie udało się pobrać zgłoszeń.');
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((page: any) => this.store.setPage(page));
  }

  setFilters(filters: any) {
    this.store.setFilters(filters);
  }
}
