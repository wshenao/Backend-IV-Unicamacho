import bcrypt from 'bcryptjs';
import request from 'supertest';
import { app } from '../src/app';
import { prisma } from '../src/lib/prisma';

export const PASSWORD = 'Clave123*';

// Deja la base de prueba vacia. El orden importa: primero lo que depende de otros.
export async function cleanDatabase() {
  await prisma.enrollment.deleteMany();
  await prisma.course.deleteMany();
  await prisma.student.deleteMany();
  await prisma.instructor.deleteMany();
  await prisma.user.deleteMany();
}

export async function loginAs(email: string): Promise<string> {
  const res = await request(app).post('/auth/login').send({ email, password: PASSWORD });
  return res.body.token;
}

// Registra un estudiante por la API (como lo haria el frontend) y devuelve su token.
export async function newStudent(email: string): Promise<string> {
  await request(app).post('/auth/register').send({ name: 'Estudiante', email, password: PASSWORD });
  return loginAs(email);
}

// Un instructor no se puede registrar por la API: se crea directo en la base.
export async function newInstructor(email: string) {
  const user = await prisma.user.create({
    data: { name: 'Instructor', email, password: await bcrypt.hash(PASSWORD, 4), role: 'INSTRUCTOR' },
  });
  const instructor = await prisma.instructor.create({ data: { name: 'Instructor', email, userId: user.id } });
  return { token: await loginAs(email), instructorId: instructor.id };
}
