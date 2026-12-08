import { delay, http, HttpResponse } from 'msw';

import { usersMock } from '../data/users.mock';

export const usersHandlers = [
  http.get('/api/users', async () => {
    await delay();

    return HttpResponse.json(usersMock);
  })
];
