import { z } from 'zod';

// z.coerce.number convierte "30" en 30. Con z.number() a secas, "30" seria rechazado.
export const createCourseSchema = z.object({
  title: z.string({ error: 'title es obligatorio' }).trim().min(3, 'title debe tener al menos 3 caracteres'),
  capacity: z.coerce
    .number({ error: 'capacity debe ser un numero' })
    .int('capacity debe ser un entero')
    .positive('capacity debe ser mayor que 0'),
  instructorId: z.coerce.number().int().positive('instructorId debe ser mayor que 0').optional(),
});

// Para editar, todos los campos son opcionales, pero debe venir al menos uno.
export const updateCourseSchema = createCourseSchema
  .omit({ instructorId: true })
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'Envie al menos un campo para actualizar');

export type CreateCourseBody = z.infer<typeof createCourseSchema>;
export type UpdateCourseBody = z.infer<typeof updateCourseSchema>;
