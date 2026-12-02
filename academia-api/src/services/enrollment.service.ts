import * as enrollmentRepository from '../repositories/enrollment.repository';
import * as studentRepository from '../repositories/student.repository';
import { assertOwner } from './course.service';
import { AuthUser } from '../models/user.model';
import { AppError } from '../errors/app-error';

// Del usuario del token al perfil de estudiante.
async function getStudent(user: AuthUser) {
  const student = await studentRepository.findByUserId(user.id);
  if (!student) throw new AppError(404, 'La cuenta no tiene perfil de estudiante', 'STUDENT_NOT_FOUND');
  return student;
}

// Las tres reglas del negocio: el curso existe, no esta matriculado ya y hay cupo.
export async function enroll(user: AuthUser, courseId: number) {
  const student = await getStudent(user);

  return enrollmentRepository.inTransaction(async (db) => {
    const course = await enrollmentRepository.lockCourse(db, courseId);
    if (!course) throw new AppError(404, 'Curso no encontrado', 'COURSE_NOT_FOUND');

    const existing = await enrollmentRepository.findOne(db, student.id, courseId);
    if (existing?.status === 'CONFIRMED') {
      throw new AppError(409, 'Ya esta matriculado en este curso', 'ALREADY_ENROLLED');
    }

    const taken = await enrollmentRepository.countConfirmed(db, courseId);
    if (taken >= course.capacity) throw new AppError(409, 'El curso no tiene cupos', 'COURSE_FULL');

    return enrollmentRepository.confirm(db, student.id, courseId);
  });
}

export async function listMine(user: AuthUser) {
  const student = await getStudent(user);
  return enrollmentRepository.findByStudent(student.id);
}

// Solo el dueno de la matricula puede cancelarla.
export async function cancelMine(user: AuthUser, enrollmentId: number) {
  const student = await getStudent(user);
  const enrollment = await enrollmentRepository.findById(enrollmentId);
  if (!enrollment) throw new AppError(404, 'Matricula no encontrada', 'ENROLLMENT_NOT_FOUND');
  if (enrollment.studentId !== student.id) {
    throw new AppError(403, 'Solo puede cancelar sus propias matriculas', 'NOT_ENROLLMENT_OWNER');
  }
  if (enrollment.status === 'CANCELLED') {
    throw new AppError(409, 'La matricula ya estaba cancelada', 'ALREADY_CANCELLED');
  }
  return enrollmentRepository.cancel(enrollmentId);
}

// Los matriculados de un curso: solo su instructor o el ADMIN.
export async function listByCourse(user: AuthUser, courseId: number) {
  await assertOwner(courseId, user);
  return enrollmentRepository.findByCourse(courseId);
}
