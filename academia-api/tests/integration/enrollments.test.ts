import request from 'supertest';
import { app } from '../../src/app';
import { prisma } from '../../src/lib/prisma';
import { cleanDatabase, newInstructor, newStudent } from '../helpers';

beforeEach(cleanDatabase);
afterAll(() => prisma.$disconnect());

const enroll = (token: string, courseId: number) =>
  request(app).post('/enrollments').set('Authorization', `Bearer ${token}`).send({ courseId });

describe('POST /enrollments', () => {
  it('matricula y aparece en mis matriculas', async () => {
    const course = await prisma.course.create({ data: { title: 'Backend', capacity: 1 } });
    const token = await newStudent('ana@test.com');

    const res = await enroll(token, course.id);
    const mine = await request(app).get('/enrollments/mine').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(201);
    expect(mine.body).toHaveLength(1);
    expect(mine.body[0].course.title).toBe('Backend');
  });

  it('responde 409 si no hay cupos o si ya estaba matriculado', async () => {
    const course = await prisma.course.create({ data: { title: 'Backend', capacity: 1 } });
    const ana = await newStudent('ana@test.com');
    const luis = await newStudent('luis@test.com');
    await enroll(ana, course.id);

    expect((await enroll(ana, course.id)).body.error.code).toBe('ALREADY_ENROLLED');
    expect((await enroll(luis, course.id)).body.error.code).toBe('COURSE_FULL');
  });

  it('seis estudiantes al tiempo por el ultimo cupo: solo entra uno', async () => {
    const course = await prisma.course.create({ data: { title: 'Backend', capacity: 1 } });
    const emails = ['a', 'b', 'c', 'd', 'e', 'f'].map((letter) => `${letter}@test.com`);
    const tokens = await Promise.all(emails.map(newStudent));

    const answers = await Promise.all(tokens.map((token) => enroll(token, course.id)));

    expect(answers.filter((r) => r.status === 201)).toHaveLength(1);
    expect(answers.filter((r) => r.status === 409)).toHaveLength(5);
    expect(await prisma.enrollment.count()).toBe(1);
  });

  it('sin token responde 401 y con un INSTRUCTOR, 403', async () => {
    const { token } = await newInstructor('laura@test.com');

    expect((await request(app).post('/enrollments').send({ courseId: 1 })).status).toBe(401);
    expect((await enroll(token, 1)).status).toBe(403);
  });
});

describe('PATCH /enrollments/:id/cancel', () => {
  it('cancelar libera el cupo y otro estudiante no puede cancelar la mia', async () => {
    const course = await prisma.course.create({ data: { title: 'Backend', capacity: 1 } });
    const ana = await newStudent('ana@test.com');
    const luis = await newStudent('luis@test.com');
    const { body } = await enroll(ana, course.id);
    const cancel = (token: string) =>
      request(app).patch(`/enrollments/${body.id}/cancel`).set('Authorization', `Bearer ${token}`);

    expect((await cancel(luis)).body.error.code).toBe('NOT_ENROLLMENT_OWNER');
    expect((await cancel(ana)).body.status).toBe('CANCELLED');
    expect((await cancel(ana)).body.error.code).toBe('ALREADY_CANCELLED');
    expect((await enroll(luis, course.id)).status).toBe(201);
  });
});
