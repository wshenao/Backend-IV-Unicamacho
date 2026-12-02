import { z } from 'zod';

export const createEnrollmentSchema = z.object({
  courseId: z.coerce
    .number({ error: 'courseId debe ser un numero' })
    .int('courseId debe ser un entero')
    .positive('courseId debe ser mayor que 0'),
});
