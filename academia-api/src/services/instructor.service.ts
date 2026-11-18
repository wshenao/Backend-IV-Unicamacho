import * as instructorRepository from '../repositories/instructor.repository';
import { InstructorInput } from '../models/instructor.model';
import { AppError } from '../errors/app-error';

const noEncontrado = () => new AppError(404, 'Instructor no encontrado', 'INSTRUCTOR_NOT_FOUND');

export async function listInstructors() {
  return instructorRepository.findAll();
}

export async function findInstructorById(id: number) {
  const instructor = await instructorRepository.findById(id);
  if (!instructor) throw noEncontrado();
  return instructor;
}

// Si el email ya existe, Prisma lanza P2002 y el middleware de errores responde 409.
export async function createInstructor(data: InstructorInput) {
  return instructorRepository.create(data);
}

export async function updateInstructor(id: number, data: Partial<InstructorInput>) {
  const instructor = await instructorRepository.update(id, data);
  if (!instructor) throw noEncontrado();
  return instructor;
}

export async function deleteInstructor(id: number) {
  const deleted = await instructorRepository.remove(id);
  if (!deleted) throw noEncontrado();
}
