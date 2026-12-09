import { ApiPage } from '../../../shared/models/api-page.model';
import { TicketPriority, TicketStatus, UserReference } from './ticket.model';

export interface TicketDto {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: string;
  reporter: UserReference;
  assignee: UserReference | null;
  createdAt: string;
  dueAt: string | null;
}

export type TicketPageDto = ApiPage<TicketDto>;
