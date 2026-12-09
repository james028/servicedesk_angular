import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { buildTicketParams } from './tickets.queries';
import { TicketPageDto } from '../model/ticket.dto';
import { TicketFilters } from '../model/ticket-filters';

@Injectable({ providedIn: 'root' })
export class TicketsApiService {
  private http = inject(HttpClient);

  getTickets(filters: TicketFilters): Observable<TicketPageDto> {
    console.log(filters, "w api");
    return this.http.get<TicketPageDto>('/api/tickets', {
      params: buildTicketParams(filters),
    });
  }

  // updateStatus(id: string, status: TicketStatus): Observable<TicketDto> {
  //   return this.http.patch<TicketDto>(`/api/tickets/${id}/status`, { status });
  // }
}
