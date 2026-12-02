import { prisma } from '../lib/prisma';

// El perfil de estudiante que pertenece a una cuenta de usuario.
export function findByUserId(userId: number) {
  return prisma.student.findUnique({ where: { userId } });
}
