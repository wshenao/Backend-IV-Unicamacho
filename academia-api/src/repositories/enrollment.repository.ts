import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';

// Db es el cliente con el que se consulta dentro de una transaccion.
export type Db = Prisma.TransactionClient;

// Transaccion: todo lo que pase adentro se guarda completo, o no se guarda nada.
export function inTransaction<T>(work: (db: Db) => Promise<T>): Promise<T> {
  return prisma.$transaction(work);
}

interface LockedCourse {
  id: number;
  capacity: number;
}

// FOR UPDATE aparta la fila del curso: si dos estudiantes piden el ultimo cupo
// al mismo tiempo, el segundo espera a que termine el primero.
export async function lockCourse(db: Db, courseId: number): Promise<LockedCourse | null> {
  const rows = await db.$queryRaw<LockedCourse[]>`
    SELECT id, capacity FROM "Course" WHERE id = ${courseId} FOR UPDATE`;
  return rows[0] ?? null;
}

export function findOne(db: Db, studentId: number, courseId: number) {
  return db.enrollment.findUnique({ where: { studentId_courseId: { studentId, courseId } } });
}

export function countConfirmed(db: Db, courseId: number) {
  return db.enrollment.count({ where: { courseId, status: 'CONFIRMED' } });
}

// Crea la matricula o, si estaba cancelada, la vuelve a activar.
export function confirm(db: Db, studentId: number, courseId: number) {
  return db.enrollment.upsert({
    where: { studentId_courseId: { studentId, courseId } },
    update: { status: 'CONFIRMED', enrolledAt: new Date() },
    create: { studentId, courseId },
  });
}

export function findById(id: number) {
  return prisma.enrollment.findUnique({ where: { id } });
}

// Borrado logico: la matricula no se elimina, cambia de estado.
export function cancel(id: number) {
  return prisma.enrollment.update({ where: { id }, data: { status: 'CANCELLED' } });
}

export function findByStudent(studentId: number) {
  return prisma.enrollment.findMany({
    where: { studentId },
    orderBy: { enrolledAt: 'desc' },
    include: { course: { select: { id: true, title: true } } },
  });
}

export function findByCourse(courseId: number) {
  return prisma.enrollment.findMany({
    where: { courseId, status: 'CONFIRMED' },
    orderBy: { enrolledAt: 'asc' },
    include: { student: { select: { id: true, name: true, email: true } } },
  });
}
