import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as userRepository from '../repositories/user.repository';
import { AuthUser, RegisterInput } from '../models/user.model';
import { AppError } from '../errors/app-error';

function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('Falta JWT_SECRET en el archivo .env');
  return secret;
}

// Registro publico: SIEMPRE crea un STUDENT. El rol nunca se toma del body.
export async function register({ name, email, password }: RegisterInput) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userRepository.create({ name, email, password: hashedPassword, role: 'STUDENT' });
  if (!user) throw new AppError(409, 'El email ya esta registrado', 'EMAIL_TAKEN');
  return user;
}

// Mismo error si el email no existe o si la contrasena esta mal: no revelamos cual de los dos fallo.
export async function login(email: string, password: string) {
  const user = await userRepository.findByEmail(email);
  const isValid = user ? await bcrypt.compare(password, user.password) : false;
  if (!user || !isValid) throw new AppError(401, 'Credenciales invalidas', 'INVALID_CREDENTIALS');
  const payload: AuthUser = { id: user.id, role: user.role };
  return jwt.sign(payload, getSecret(), { expiresIn: '2h' });
}

export function verifyToken(token: string): AuthUser {
  // algorithms fija el algoritmo esperado: rechaza tokens sin firma ("alg": "none").
  return jwt.verify(token, getSecret(), { algorithms: ['HS256'] }) as AuthUser;
}

export async function getProfile(id: number) {
  const user = await userRepository.findById(id);
  if (!user) throw new AppError(404, 'Usuario no encontrado', 'USER_NOT_FOUND');
  return user;
}
