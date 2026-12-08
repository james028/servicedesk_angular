import { delay, http, HttpResponse } from 'msw';

import { usersMock } from '../data/users.mock';

export const authHandlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await delay(500);

    //const body = await request.json();
    const body = (await request.json()) as { email: string };
    const user = usersMock.find(item => item.email === body.email);

    if (!user) {
      return HttpResponse.json(
        { message: 'Invalid credentials' },
        { status: 401 }
      );
    }

    return HttpResponse.json({
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
      user: {
        ...user,
        permissions: ['ticket.read', 'ticket.create']
      }
    });
  }),

  http.get('/api/me', async () => {
    await delay();

    return HttpResponse.json({
      ...usersMock[0],
      permissions: ['ticket.read', 'ticket.create']
    });
  }),

  http.post('/api/auth/refreshToken', async ({ request }) => {
    await delay();

    const body = (await request.json()) as { refreshToken?: string };

    if (!body?.refreshToken) {
      return HttpResponse.json(
        { message: 'Invalid refresh token' },
        { status: 401 }
      );
    }

    return HttpResponse.json({
      accessToken: 'mock-access-token-refreshed',
      refreshToken: body.refreshToken
    });
  }),

  http.post('/api/auth/logout', async () => {
    await delay();

    return new HttpResponse(null, { status: 204 });
  })
];
