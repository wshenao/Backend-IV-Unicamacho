import { Request, Response } from 'express';
import * as instructorService from '../services/instructor.service';

export async function getAllInstructors(req: Request, res: Response) {
  res.status(200).json(await instructorService.listInstructors());
}

export async function getInstructorById(req: Request, res: Response) {
  res.status(200).json(await instructorService.findInstructorById(Number(req.params.id)));
}

export async function createInstructor(req: Request, res: Response) {
  res.status(201).json(await instructorService.createInstructor(req.body));
}

export async function updateInstructor(req: Request, res: Response) {
  res.status(200).json(await instructorService.updateInstructor(Number(req.params.id), req.body));
}

export async function deleteInstructor(req: Request, res: Response) {
  await instructorService.deleteInstructor(Number(req.params.id));
  res.status(204).send();
}
