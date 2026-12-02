import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";

const safeFields = {id: true, name: true, email: true, role: true } as const;

export function findByEmail(email: string){
    return prisma.user.findUnique({ where: { email }});
}
export function findById(id: number){
    return prisma.user.findUnique({ where: { id }, select: safeFields});
}

// Crea la cuenta y, en la misma operacion, su perfil de estudiante.
// Si el email ya existe (P2002) devuelve null y el Service responde 409.
export async function createStudentAccount(data: { name: string; email: string; password: string }) {
    const { name, email, password } = data;
    try {
        return await prisma.user.create({
            data: { name, email, password, role: 'STUDENT', student: { create: { name, email } } },
            select: safeFields,
        });
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') return null;
        throw error;
    }
}
