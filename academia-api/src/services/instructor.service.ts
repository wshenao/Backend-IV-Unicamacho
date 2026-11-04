import * as instructorRepository from '../repositories/instructor.repository';
import { InstructorInput } from '../models/instructor.model';

export async function listInstructors() {
  return instructorRepository.findAll();
}

export async function findInstructorById(id: number) {
  return instructorRepository.findById(id);
}

export async function createInstructor(data: InstructorInput) {
  return instructorRepository.create(data);
}

export async function updateInstructor(id: number, data: Partial<InstructorInput>) {
  return instructorRepository.update(id, data);
}

export async function deleteInstructor(id: number) {
  return instructorRepository.remove(id);
}
