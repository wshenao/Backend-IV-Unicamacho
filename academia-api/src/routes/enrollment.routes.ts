import { Router } from 'express';
import { createEnrollment, getMyEnrollments, cancelEnrollment } from '../controllers/enrollment.controller';
import { requireAuth, requireRole } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createEnrollmentSchema } from '../schemas/enrollment.schema';

const router = Router();
const id = validate(idParamSchema, 'params');

// Todo en este archivo es solo para estudiantes.
router.use(requireAuth, requireRole('STUDENT'));

/**
 * @swagger
 * /enrollments:
 *   post:
 *     summary: Matricularse en un curso (STUDENT)
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [courseId]
 *             properties:
 *               courseId: { type: integer, minimum: 1, example: 2 }
 *     responses:
 *       201:
 *         description: Matricula confirmada
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Enrollment' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409:
 *         description: Ya matriculado (ALREADY_ENROLLED) o sin cupos (COURSE_FULL)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post('/', validate(createEnrollmentSchema), createEnrollment);

/**
 * @swagger
 * /enrollments/mine:
 *   get:
 *     summary: Mis matriculas (STUDENT)
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Las matriculas del estudiante del token
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/MyEnrollment' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get('/mine', getMyEnrollments);

/**
 * @swagger
 * /enrollments/{id}/cancel:
 *   patch:
 *     summary: Cancelar mi matricula (solo su dueno)
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: Matricula cancelada
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Enrollment' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409:
 *         description: Ya estaba cancelada (ALREADY_CANCELLED)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.patch('/:id/cancel', id, cancelEnrollment);

export default router;
