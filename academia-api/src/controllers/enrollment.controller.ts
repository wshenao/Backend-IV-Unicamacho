import { Response } from 'express';
import * as enrollmentService from '../services/enrollment.service';
import { AuthRequest } from '../middlewares/auth.middleware';

export async function createEnrollment(req: AuthRequest, res: Response) {
  res.status(201).json(await enrollmentService.enroll(req.user!, req.body.courseId));
}

export async function getMyEnrollments(req: AuthRequest, res: Response) {
  res.status(200).json(await enrollmentService.listMine(req.user!));
}

export async function cancelEnrollment(req: AuthRequest, res: Response) {
  res.status(200).json(await enrollmentService.cancelMine(req.user!, Number(req.params.id)));
}

export async function getCourseEnrollments(req: AuthRequest, res: Response) {
  res.status(200).json(await enrollmentService.listByCourse(req.user!, Number(req.params.id)));
}
