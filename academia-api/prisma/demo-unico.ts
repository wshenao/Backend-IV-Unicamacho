// Demuestra la restriccion @@unique([studentId, courseId]).
// Ejecutar: npx tsx prisma/demo-unico.ts
import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Luis no tiene matricula en el seed, asi que el intento 1 funciona la primera vez.
  const student = await prisma.student.findUniqueOrThrow({ where: { email: 'luis@estudiante.edu' } });
  const course = await prisma.course.findFirstOrThrow({ where: { title: 'Backend V' } });

  for (let intento = 1; intento <= 2; intento++) {
    try {
      await prisma.enrollment.create({ data: { studentId: student.id, courseId: course.id } });
      console.log(`Intento ${intento}: matricula creada`);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        console.log(`Intento ${intento}: la base rechazo la fila. Codigo ${error.code}`);
      } else {
        throw error;
      }
    }
  }
}

main().finally(() => prisma.$disconnect());
