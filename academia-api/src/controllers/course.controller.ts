import { Request, Response } from 'express';
import * as courseService from '../services/course.service';

// Unico cambio respecto a la Clase 5: async en la funcion y await en la llamada al Service.

export async function getAllCourses(req: Request, res: Response) {
  res.status(200).json(await courseService.listCourses());
}

export async function getCourseById(req: Request, res: Response) {
  const course = await courseService.findCourseById(Number(req.params.id));
  if (!course) {
    return res.status(404).json({ error: 'Curso no encontrado' });
  }
  res.status(200).json(course);
}

export async function createCourse(req: Request, res: Response) {
  const { title } = req.body ?? {};
  // capacity puede llegar como texto ("30"); Prisma espera un entero.
  const capacity = Number(req.body?.capacity);
  if (!title || !Number.isInteger(capacity) || capacity <= 0) {
    return res.status(400).json({ error: 'title es obligatorio y capacity debe ser un entero mayor que 0' });
  }
  const course = await courseService.createCourse({ title, capacity });
  res.status(201).json(course);
}

export async function updateCourse(req: Request, res: Response) {
  const { title } = req.body ?? {};
  const capacity = req.body?.capacity === undefined ? undefined : Number(req.body.capacity);
  if (capacity !== undefined && (!Number.isInteger(capacity) || capacity <= 0)) {
    return res.status(400).json({ error: 'capacity debe ser un entero mayor que 0' });
  }
  const course = await courseService.updateCourse(Number(req.params.id), { title, capacity });
  if (!course) {
    return res.status(404).json({ error: 'Curso no encontrado' });
  }
  res.status(200).json(course);
}

export async function deleteCourse(req: Request, res: Response) {
  const deleted = await courseService.deleteCourse(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ error: 'Curso no encontrado' });
  }
  res.status(204).send();
}
