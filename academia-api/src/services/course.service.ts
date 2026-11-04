import * as courseRepository from '../repositories/course.repository';
import { CourseInput } from '../models/course.model';

// Mismas funciones y mismos nombres que en la Clase 5.
// Cambia por dentro (ahora llaman al Repository) y ahora son async.

export async function listCourses() {
  return courseRepository.findAll();
}

export async function findCourseById(id: number) {
  return courseRepository.findById(id);
}

export async function createCourse(data: CourseInput) {
  return courseRepository.create(data);
}

export async function updateCourse(id: number, data: Partial<CourseInput>) {
  return courseRepository.update(id, data);
}

export async function deleteCourse(id: number) {
  return courseRepository.remove(id);
}
