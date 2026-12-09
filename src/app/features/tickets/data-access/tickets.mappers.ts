import { ApiPage } from '../../../shared/models/api-page.model';
import { TicketDto, TicketPageDto } from '../model/ticket.dto';
import { Ticket } from '../model/ticket.model';

export const toTicket = (dto: TicketDto): Ticket => ({
  ...dto,
  createdAt: new Date(dto.createdAt),
  dueAt: dto.dueAt ? new Date(dto.dueAt) : null,
});

export const toTicketPage = (dto: TicketPageDto): ApiPage<Ticket> => ({
  ...dto,
  items: dto.items.map(toTicket),
});
