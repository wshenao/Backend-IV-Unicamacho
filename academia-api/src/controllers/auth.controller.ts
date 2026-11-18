import { Request, Response } from 'express';
import * as authService from '../services/auth.service';
import { AuthRequest } from '../middlewares/auth.middleware';

// Sin if de validacion ni try/catch: el body ya llega validado por Zod
// y cualquier error que lance el Service lo atiende el middleware de errores.
export async function register(req: Request, res: Response) {
  res.status(201).json(await authService.register(req.body));
}

export async function login(req: Request, res: Response) {
  const token = await authService.login(req.body.email, req.body.password);
  res.status(200).json({ token });
}

export async function me(req: AuthRequest, res: Response) {
  res.status(200).json(await authService.getProfile(req.user!.id));
}
