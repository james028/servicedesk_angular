import { TicketPriority, TicketStatus } from './ticket.model';

export interface TicketFilters {
  page: number;
  pageSize: number;
  search: string;
  status: TicketStatus | null;
  priority: TicketPriority | null;
  sortBy: 'createdAt' | 'priority' | 'title';
  sortDirection: 'asc' | 'desc';
}

export const initialTicketFilters: TicketFilters = {
  page: 1,
  pageSize: 20,
  search: '',
  status: null,
  priority: null,
  sortBy: 'createdAt',
  sortDirection: 'desc',
};
