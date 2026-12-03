import request from 'supertest';
import { app } from '../../src/app';
import { prisma } from '../../src/lib/prisma';
import { cleanDatabase, newInstructor, newStudent } from '../helpers';

beforeEach(cleanDatabase);
afterAll(() => prisma.$disconnect());

const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

describe('GET /courses', () => {
  beforeEach(async () => {
    await prisma.course.createMany({
      data: [
        { title: 'Backend', capacity: 10 },
        { title: 'Frontend', capacity: 10 },
        { title: 'Calculo', capacity: 10 },
      ],
    });
  });

  it('pagina y dice el total en X-Total-Count', async () => {
    const res = await request(app).get('/courses?page=2&limit=2');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.headers['x-total-count']).toBe('3');
  });

  it('busca por titulo sin importar mayusculas', async () => {
    const res = await request(app).get('/courses?search=END');

    expect(res.body.map((c: { title: string }) => c.title)).toEqual(['Backend', 'Frontend']);
  });

  it('responde 400 si la pagina no es valida', async () => {
    const res = await request(app).get('/courses?page=0');

    expect(res.status).toBe(400);
  });
});

describe('Permisos sobre los cursos', () => {
  it('un STUDENT no puede crear cursos', async () => {
    const token = await newStudent('ana@test.com');
    const res = await request(app).post('/courses').set(bearer(token)).send({ title: 'Redes', capacity: 5 });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('FORBIDDEN_ROLE');
  });

  it('un INSTRUCTOR no puede editar el curso de otro', async () => {
    const owner = await newInstructor('laura@test.com');
    const other = await newInstructor('carlos@test.com');
    const created = await request(app).post('/courses').set(bearer(owner.token)).send({ title: 'Redes', capacity: 5 });

    const res = await request(app).put(`/courses/${created.body.id}`).set(bearer(other.token)).send({ capacity: 9 });

    expect(created.status).toBe(201);
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('NOT_COURSE_OWNER');
  });

  it('el dueno si puede editarlo', async () => {
    const owner = await newInstructor('laura@test.com');
    const created = await request(app).post('/courses').set(bearer(owner.token)).send({ title: 'Redes', capacity: 5 });

    const res = await request(app).put(`/courses/${created.body.id}`).set(bearer(owner.token)).send({ capacity: 9 });

    expect(res.status).toBe(200);
    expect(res.body.capacity).toBe(9);
  });
});

it('un id que no es numero responde 400 y una ruta que no existe, 404', async () => {
  expect((await request(app).get('/courses/abc')).status).toBe(400);
  expect((await request(app).get('/no-existe')).body.error.code).toBe('ROUTE_NOT_FOUND');
});
