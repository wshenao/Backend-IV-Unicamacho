import * as enrollmentRepository from '../../src/repositories/enrollment.repository';
import * as studentRepository from '../../src/repositories/student.repository';
import { enroll, cancelMine } from '../../src/services/enrollment.service';
import { AuthUser } from '../../src/models/user.model';

// Prueba UNITARIA: se prueban solo las reglas del Service.
// Los repositorios son de mentira (mocks), por eso no hace falta PostgreSQL.
jest.mock('../../src/repositories/enrollment.repository');
jest.mock('../../src/repositories/student.repository');

const enrollments = jest.mocked(enrollmentRepository);
const students = jest.mocked(studentRepository);

const user: AuthUser = { id: 1, role: 'STUDENT' };
const date = new Date();

beforeEach(() => {
  jest.resetAllMocks();
  students.findByUserId.mockResolvedValue({ id: 10, name: 'Ana', email: 'ana@test.com', userId: 1 });
  enrollments.inTransaction.mockImplementation((work) => work({} as enrollmentRepository.Db));
  enrollments.lockCourse.mockResolvedValue({ id: 5, capacity: 2 });
  enrollments.findOne.mockResolvedValue(null);
  enrollments.countConfirmed.mockResolvedValue(0);
});

describe('enroll', () => {
  it('matricula cuando hay cupo', async () => {
    const created = { id: 1, studentId: 10, courseId: 5, status: 'CONFIRMED' as const, enrolledAt: date };
    enrollments.confirm.mockResolvedValue(created);

    const result = await enroll(user, 5);

    expect(result).toEqual(created);
    expect(enrollments.confirm).toHaveBeenCalledWith(expect.anything(), 10, 5);
  });

  it('rechaza con COURSE_FULL cuando no quedan cupos', async () => {
    enrollments.countConfirmed.mockResolvedValue(2);

    await expect(enroll(user, 5)).rejects.toMatchObject({ statusCode: 409, code: 'COURSE_FULL' });
    expect(enrollments.confirm).not.toHaveBeenCalled();
  });

  it('rechaza con ALREADY_ENROLLED si ya estaba matriculado', async () => {
    enrollments.findOne.mockResolvedValue({
      id: 1, studentId: 10, courseId: 5, status: 'CONFIRMED', enrolledAt: date,
    });

    await expect(enroll(user, 5)).rejects.toMatchObject({ statusCode: 409, code: 'ALREADY_ENROLLED' });
  });

  it('deja volver a matricularse si la anterior estaba cancelada', async () => {
    enrollments.findOne.mockResolvedValue({
      id: 1, studentId: 10, courseId: 5, status: 'CANCELLED', enrolledAt: date,
    });

    await enroll(user, 5);

    expect(enrollments.confirm).toHaveBeenCalledTimes(1);
  });

  it('rechaza con COURSE_NOT_FOUND si el curso no existe', async () => {
    enrollments.lockCourse.mockResolvedValue(null);

    await expect(enroll(user, 99)).rejects.toMatchObject({ statusCode: 404, code: 'COURSE_NOT_FOUND' });
  });
});

describe('cancelMine', () => {
  it('no deja cancelar la matricula de otro estudiante', async () => {
    enrollments.findById.mockResolvedValue({
      id: 1, studentId: 77, courseId: 5, status: 'CONFIRMED', enrolledAt: date,
    });

    await expect(cancelMine(user, 1)).rejects.toMatchObject({ statusCode: 403, code: 'NOT_ENROLLMENT_OWNER' });
    expect(enrollments.cancel).not.toHaveBeenCalled();
  });
});
