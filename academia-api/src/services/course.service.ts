import * as courseRepository from '../repositories/course.repository';
import * as instructorRepository from '../repositories/instructor.repository';
import { CourseInput } from '../models/course.model';
import { AuthUser } from '../models/user.model';

export async function listCourses() {
  return courseRepository.findAll();
}

export async function findCourseById(id: number) {
  return courseRepository.findById(id);
}

// Si quien crea es INSTRUCTOR, el curso queda a su nombre.
// El ADMIN puede indicar instructorId en el body.
export async function createCourse(data: CourseInput, user: AuthUser) {
  if (user.role === 'INSTRUCTOR') {
    const instructor = await instructorRepository.findByUserId(user.id);
    data.instructorId = instructor ? instructor.id : null;
  }
  return courseRepository.create(data);
}

// Autorizacion por dueno del recurso.
// requireRole no alcanza: un INSTRUCTOR tiene el rol correcto, pero no debe tocar el curso de otro.
async function assertOwner(id: number, user: AuthUser) {
  const course = await courseRepository.findWithOwner(id);
  if (!course) throw new Error('NOT_FOUND');
  if (user.role !== 'ADMIN' && course.instructor?.userId !== user.id) {
    throw new Error('FORBIDDEN'); // no es ADMIN ni el dueno del curso
  }
}

export async function updateCourseAsOwner(id: number, user: AuthUser, data: Partial<CourseInput>) {
  await assertOwner(id, user);
  return courseRepository.update(id, data);
}

// Taller para la casa: la misma regla para borrar.
export async function deleteCourseAsOwner(id: number, user: AuthUser) {
  await assertOwner(id, user);
  return courseRepository.remove(id);
}
