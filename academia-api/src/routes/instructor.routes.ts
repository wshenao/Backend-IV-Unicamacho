import { Router } from 'express';
import {
  getAllInstructors,
  getInstructorById,
  createInstructor,
  updateInstructor,
  deleteInstructor,
} from '../controllers/instructor.controller';
import { requireAuth, requireRole } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createInstructorSchema, updateInstructorSchema } from '../schemas/instructor.schema';

const router = Router();
const id = validate(idParamSchema, 'params');

/**
 * @swagger
 * /instructors:
 *   get:
 *     summary: Listar instructores
 *     tags: [Instructors]
 *     responses:
 *       200:
 *         description: Lista de instructores
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Instructor' }
 *   post:
 *     summary: Crear un instructor (solo ADMIN)
 *     tags: [Instructors]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/InstructorInput' }
 *     responses:
 *       201:
 *         description: Instructor creado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Instructor' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       409: { $ref: '#/components/responses/Conflict' }
 */
router.get('/', getAllInstructors);
// Solo el ADMIN administra instructores.
router.post('/', requireAuth, requireRole('ADMIN'), validate(createInstructorSchema), createInstructor);

/**
 * @swagger
 * /instructors/{id}:
 *   get:
 *     summary: Obtener un instructor por id
 *     tags: [Instructors]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: El instructor
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Instructor' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   put:
 *     summary: Editar un instructor (solo ADMIN)
 *     tags: [Instructors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     requestBody:
 *       required: true
 *       description: Al menos un campo
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string, example: "Laura Gomez Rios" }
 *               email: { type: string, format: email, example: "laura.gomez@universidad.edu" }
 *     responses:
 *       200:
 *         description: Instructor actualizado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Instructor' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409: { $ref: '#/components/responses/Conflict' }
 *   delete:
 *     summary: Borrar un instructor (solo ADMIN)
 *     tags: [Instructors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       204: { description: Instructor borrado, sin cuerpo }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409: { $ref: '#/components/responses/Conflict' }
 */
router.get('/:id', id, getInstructorById);
router.put('/:id', requireAuth, requireRole('ADMIN'), id, validate(updateInstructorSchema), updateInstructor);
router.delete('/:id', requireAuth, requireRole('ADMIN'), id, deleteInstructor);

export default router;
