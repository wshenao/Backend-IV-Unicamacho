import { Request, Response } from 'express';
import * as courseService from '../services/course.service';
import { AuthRequest } from '../middlewares/auth.middleware';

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

// Recibe AuthRequest porque la ruta pasa antes por requireAuth.
export async function createCourse(req: AuthRequest, res: Response) {
  const { title, instructorId } = req.body ?? {};
  // capacity puede llegar como texto ("30"); Prisma espera un entero.
  const capacity = Number(req.body?.capacity);
  if (!title || !Number.isInteger(capacity) || capacity <= 0) {
    return res.status(400).json({ error: 'title es obligatorio y capacity debe ser un entero mayor que 0' });
  }
  const course = await courseService.createCourse({ title, capacity, instructorId }, req.user!);
  res.status(201).json(course);
}

// Solo el dueno del curso o un ADMIN pueden editarlo.
export async function updateCourse(req: AuthRequest, res: Response) {
  const { title } = req.body ?? {};
  const capacity = req.body?.capacity === undefined ? undefined : Number(req.body.capacity);
  if (capacity !== undefined && (!Number.isInteger(capacity) || capacity <= 0)) {
    return res.status(400).json({ error: 'capacity debe ser un entero mayor que 0' });
  }
  try {
    const course = await courseService.updateCourseAsOwner(Number(req.params.id), req.user!, { title, capacity });
    res.status(200).json(course);
  } catch (error) {
    if (error instanceof Error && error.message === 'NOT_FOUND') {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    if (error instanceof Error && error.message === 'FORBIDDEN') {
      return res.status(403).json({ error: 'Solo el instructor dueno del curso puede editarlo' });
    }
    throw error;
  }
}

// Taller para la casa: solo el dueno del curso o un ADMIN pueden borrarlo.
export async function deleteCourse(req: AuthRequest, res: Response) {
  try {
    await courseService.deleteCourseAsOwner(Number(req.params.id), req.user!);
    res.status(204).send();
  } catch (error) {
    if (error instanceof Error && error.message === 'NOT_FOUND') {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }
    if (error instanceof Error && error.message === 'FORBIDDEN') {
      return res.status(403).json({ error: 'Solo el instructor dueno del curso puede borrarlo' });
    }
    throw error;
  }
}
