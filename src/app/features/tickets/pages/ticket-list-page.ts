import { AsyncPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { combineLatest } from 'rxjs';
import { PageHeaderComponent } from '../../../shared/ui/page-header/page-header.component';
import { TicketsFacade } from '../data-access/tickets.facade';

@Component({
  selector: 'app-ticket-list-page',
  standalone: true,
  providers: [TicketsFacade],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, DatePipe, PageHeaderComponent],
  templateUrl: './ticket-list-page.html',
})
export class TicketListPage {
  protected ticketsFacade = inject(TicketsFacade);
  protected vm$ = combineLatest({
    tickets: toObservable(this.ticketsFacade.tickets),
    totalCount: toObservable(this.ticketsFacade.totalCount),
    status: toObservable(this.ticketsFacade.status),
    error: toObservable(this.ticketsFacade.error),
  });

  onSearch(event: Event) {
    this.ticketsFacade.setFilters({ search: (event.target as HTMLInputElement).value });
  }
}
