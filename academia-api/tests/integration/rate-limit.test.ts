import request from 'supertest';
import { app } from '../../src/app';
import { prisma } from '../../src/lib/prisma';

afterAll(() => prisma.$disconnect());

// Va en su propio archivo: cada archivo arranca con el contador en cero.
it('despues de 10 intentos fallidos responde 429', async () => {
  const wrong = { email: 'nadie@test.com', password: 'mala' };
  for (let i = 0; i < 10; i++) {
    const res = await request(app).post('/auth/login').send(wrong);
    expect(res.status).toBe(401);
  }

  const res = await request(app).post('/auth/login').send(wrong);

  expect(res.status).toBe(429);
  expect(res.body.error.code).toBe('TOO_MANY_REQUESTS');
});
