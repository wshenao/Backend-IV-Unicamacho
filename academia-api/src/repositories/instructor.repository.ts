import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { InstructorInput } from '../models/instructor.model';

function isNotFound(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025';
}

export function findAll() {
  return prisma.instructor.findMany({ orderBy: { id: 'asc' } });
}

export function findById(id: number) {
  return prisma.instructor.findUnique({ where: { id } });
}

// Si el email ya existe, Prisma lanza P2002 (se maneja bien en la clase de manejo de errores).
export function create(data: InstructorInput) {
  return prisma.instructor.create({ data });
}

export async function update(id: number, data: Partial<InstructorInput>) {
  try {
    return await prisma.instructor.update({ where: { id }, data });
  } catch (error) {
    if (isNotFound(error)) return null;
    throw error;
  }
}

export async function remove(id: number): Promise<boolean> {
  try {
    await prisma.instructor.delete({ where: { id } });
    return true;
  } catch (error) {
    if (isNotFound(error)) return false;
    throw error;
  }
}

// El perfil de instructor que pertenece a una cuenta de usuario.
export function findByUserId(userId: number) {
  return prisma.instructor.findUnique({ where: { userId } });
}
