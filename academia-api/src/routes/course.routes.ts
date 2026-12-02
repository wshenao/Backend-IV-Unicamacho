import { Router } from 'express';
import { getAllCourses, getCourseById, createCourse, updateCourse, deleteCourse } from '../controllers/course.controller';
import { getCourseEnrollments } from '../controllers/enrollment.controller';
import { requireAuth, requireRole } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createCourseSchema, updateCourseSchema } from '../schemas/course.schema';

const router = Router();
const id = validate(idParamSchema, 'params');

// Orden de cada ruta: quien eres -> que puedes hacer -> los datos son validos -> controlador.

/**
 * @swagger
 * /courses:
 *   get:
 *     summary: Listar todos los cursos
 *     tags: [Courses]
 *     responses:
 *       200:
 *         description: Lista de cursos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Course' }
 *   post:
 *     summary: Crear un curso (INSTRUCTOR o ADMIN)
 *     description: Si lo crea un INSTRUCTOR, el curso queda a su nombre.
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CourseInput' }
 *     responses:
 *       201:
 *         description: Curso creado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Course' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 */
router.get('/', getAllCourses);
router.post('/', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), validate(createCourseSchema), createCourse);

/**
 * @swagger
 * /courses/{id}/enrollments:
 *   get:
 *     summary: Matriculados de un curso (su instructor dueno o ADMIN)
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: Matriculas confirmadas con los datos del estudiante
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/CourseEnrollment' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get('/:id/enrollments', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), id, getCourseEnrollments);

/**
 * @swagger
 * /courses/{id}:
 *   get:
 *     summary: Obtener un curso por id
 *     tags: [Courses]
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       200:
 *         description: El curso
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Course' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   put:
 *     summary: Editar un curso (solo su instructor dueno o ADMIN)
 *     tags: [Courses]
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
 *               title: { type: string, example: "Backend avanzado" }
 *               capacity: { type: integer, example: 40 }
 *     responses:
 *       200:
 *         description: Curso actualizado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Course' }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   delete:
 *     summary: Borrar un curso (solo su instructor dueno o ADMIN)
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParam'
 *     responses:
 *       204: { description: Curso borrado, sin cuerpo }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409: { $ref: '#/components/responses/Conflict' }
 */
router.get('/:id', id, getCourseById);
router.put('/:id', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), id, validate(updateCourseSchema), updateCourse);
router.delete('/:id', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), id, deleteCourse);

export default router;
