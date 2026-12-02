import * as courseRepository from '../repositories/course.repository';
import * as instructorRepository from '../repositories/instructor.repository';
import { CourseInput } from '../models/course.model';
import { AuthUser } from '../models/user.model';
import { ListCoursesQuery } from '../schemas/course.schema';
import { AppError } from '../errors/app-error';

export async function listCourses(query: ListCoursesQuery) {
  return courseRepository.findPage(query);
}

export async function listMyCourses(user: AuthUser) {
  return courseRepository.findByInstructorUser(user.id);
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

// Autorizacion por dueno del recurso: el rol no basta, el curso tiene que ser suyo.
export async function assertOwner(id: number, user: AuthUser) {
  const course = await courseRepository.findWithOwner(id);
  if (!course) throw new AppError(404, 'Curso no encontrado', 'COURSE_NOT_FOUND');
  if (user.role !== 'ADMIN' && course.instructor?.userId !== user.id) {
    throw new AppError(403, 'Solo el instructor dueno del curso o el ADMIN pueden hacer esto', 'NOT_COURSE_OWNER');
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
