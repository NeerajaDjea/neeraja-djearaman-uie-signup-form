import { http, HttpResponse } from 'msw';

export const handlers = [
  http.post('*/api/signup', () => {
    return HttpResponse.json({ message: 'Signup successful' }, { status: 200 });
  }),
];
