import { delay, http, HttpResponse } from 'msw';

import { ticketsMock } from '../data/tickets.mock';
import { usersMock } from '../data/users.mock';
import { paginate } from '../utils/pagination';

const priorityOrder = { LOW: 0, MEDIUM: 1, HIGH: 2, CRITICAL: 3 } as const;

const ref = (id: string | null) => {
  const user = usersMock.find((u) => u.id === id);
  return user ? { id: user.id, fullName: user.fullName } : null;
};

export const ticketsHandlers = [
  http.get('/api/tickets', async ({ request }) => {
    await delay(400);

    const q = new URL(request.url).searchParams;
    const page = Number(q.get('page') ?? 1);
    const pageSize = Number(q.get('pageSize') ?? 20);
    const search = (q.get('search') ?? '').toLowerCase();
    const status = q.get('status');
    const priority = q.get('priority');
    const sortBy = q.get('sortBy') ?? 'createdAt';
    const dir = q.get('sortDirection') === 'asc' ? 1 : -1;

    if (search === 'fail') {
      return HttpResponse.json({ message: 'Mock server error' }, { status: 500 });
    }

    const filtered = ticketsMock
      .filter((t) => !search || t.title.toLowerCase().includes(search))
      .filter((t) => !status || t.status === status)
      .filter((t) => !priority || t.priority === priority)
      .sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title) * dir;
        if (sortBy === 'priority')
          { // @ts-ignore
            return (priorityOrder[a.priority] - priorityOrder[b.priority]) * dir;
          }
        return a.createdAt.localeCompare(b.createdAt) * dir;
      })
      .map(({ reporterId, assigneeId, ...t }) => ({
        ...t,
        reporter: ref(reporterId)!,
        assignee: ref(assigneeId),
      }));

    return HttpResponse.json(paginate(filtered, page, pageSize));
  }),

  http.patch('/api/tickets/:id/status', async ({ params, request }) => {
    await delay(300);

    const { status } = (await request.json()) as { status: string };
    const ticket = ticketsMock.find((t) => t.id === params['id']);

    if (!ticket) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    }

    (ticket as { status: string }).status = status;
    const { reporterId, assigneeId, ...rest } = ticket;

    return HttpResponse.json({
      ...rest,
      reporter: ref(reporterId)!,
      assignee: ref(assigneeId),
    });
  }),
];
