import { Request, Response } from 'express';
import * as courseService from '../services/course.service';
import { AuthRequest } from '../middlewares/auth.middleware';

// Controladores delgados: leen la peticion, llaman al Service y responden.
// La validacion la hace Zod en la ruta; los errores, el middleware de errores.

export async function getAllCourses(req: Request, res: Response) {
  const { courses, total } = await courseService.listCourses(res.locals.query);
  // La lista va en el cuerpo y el total, en una cabecera.
  res.set('X-Total-Count', String(total)).status(200).json(courses);
}

export async function getMyCourses(req: AuthRequest, res: Response) {
  res.status(200).json(await courseService.listMyCourses(req.user!));
}

export async function getCourseById(req: Request, res: Response) {
  res.status(200).json(await courseService.findCourseById(Number(req.params.id)));
}

export async function createCourse(req: AuthRequest, res: Response) {
  res.status(201).json(await courseService.createCourse(req.body, req.user!));
}

export async function updateCourse(req: AuthRequest, res: Response) {
  res.status(200).json(await courseService.updateCourseAsOwner(Number(req.params.id), req.user!, req.body));
}

export async function deleteCourse(req: AuthRequest, res: Response) {
  await courseService.deleteCourseAsOwner(Number(req.params.id), req.user!);
  res.status(204).send();
}
