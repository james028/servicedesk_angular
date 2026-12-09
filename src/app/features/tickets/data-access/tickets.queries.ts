import { HttpParams } from '@angular/common/http';
import { TicketFilters } from '../model/ticket-filters';


export function buildTicketParams(filters: TicketFilters): HttpParams {
  let params = new HttpParams()
    .set('page', filters.page)
    .set('pageSize', filters.pageSize)
    .set('sortBy', filters.sortBy)
    .set('sortDirection', filters.sortDirection);

  if (filters.search.trim()) params = params.set('search', filters.search.trim());
  if (filters.status) params = params.set('status', filters.status);
  if (filters.priority) params = params.set('priority', filters.priority);

  return params;
}
