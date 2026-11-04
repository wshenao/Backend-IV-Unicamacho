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
  const { title, capacity } = req.body ?? {};
  if (!title || !capacity) {
    return res.status(400).json({ error: 'title y capacity son obligatorios' });
  }
  const course = await courseService.createCourse({ title, capacity });
  res.status(201).json(course);
}

export async function updateCourse(req: Request, res: Response) {
  const { title, capacity } = req.body ?? {};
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
