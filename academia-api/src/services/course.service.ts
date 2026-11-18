import * as courseRepository from '../repositories/course.repository';
import * as instructorRepository from '../repositories/instructor.repository';
import { CourseInput } from '../models/course.model';
import { AuthUser } from '../models/user.model';
import { AppError } from '../errors/app-error';

export async function listCourses() {
  return courseRepository.findAll();
}

export async function findCourseById(id: number) {
  const course = await courseRepository.findById(id);
  if (!course) throw new AppError(404, 'Curso no encontrado', 'COURSE_NOT_FOUND');
  return course;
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

// Autorizacion por dueno del recurso: antes lanzaba Error('NOT_FOUND') y el controlador
// comparaba textos. Ahora el error ya trae su codigo HTTP.
async function assertOwner(id: number, user: AuthUser) {
  const course = await courseRepository.findWithOwner(id);
  if (!course) throw new AppError(404, 'Curso no encontrado', 'COURSE_NOT_FOUND');
  if (user.role !== 'ADMIN' && course.instructor?.userId !== user.id) {
    throw new AppError(403, 'Solo el instructor dueno del curso puede modificarlo', 'NOT_COURSE_OWNER');
  }
}

export async function updateCourseAsOwner(id: number, user: AuthUser, data: Partial<CourseInput>) {
  await assertOwner(id, user);
  return courseRepository.update(id, data);
}

export async function deleteCourseAsOwner(id: number, user: AuthUser) {
  await assertOwner(id, user);
  await courseRepository.remove(id);
}
