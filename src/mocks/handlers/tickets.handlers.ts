import { delay, http, HttpResponse } from 'msw';

import { ticketsMock } from '../data/tickets.mock';
import { paginate } from '../utils/pagination';

export const ticketsHandlers = [
  http.get('/api/tickets', async ({ request }) => {
    await delay();

    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? 1);
    const pageSize = Number(url.searchParams.get('pageSize') ?? 20);

    return HttpResponse.json(
      paginate(ticketsMock, page, pageSize)
    );
  })
];
