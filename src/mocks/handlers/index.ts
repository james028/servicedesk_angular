import { authHandlers } from './auth.handlers';
import { ticketsHandlers } from './tickets.handlers';
import { usersHandlers } from './users.handlers';

export const handlers = [
  ...authHandlers,
  ...ticketsHandlers,
  ...usersHandlers
];
