import { z } from 'zod';

export const createInstructorSchema = z.object({
  name: z.string({ error: 'name es obligatorio' }).trim().min(2, 'name debe tener al menos 2 caracteres'),
  email: z.email('email no es valido'),
});

export const updateInstructorSchema = createInstructorSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'Envie al menos un campo para actualizar');
