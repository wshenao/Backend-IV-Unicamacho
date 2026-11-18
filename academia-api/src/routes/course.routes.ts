import { Router } from 'express';
import { getAllCourses, getCourseById, createCourse, updateCourse, deleteCourse } from '../controllers/course.controller';
import { requireAuth, requireRole } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { idParamSchema } from '../schemas/common.schema';
import { createCourseSchema, updateCourseSchema } from '../schemas/course.schema';

const router = Router();
const id = validate(idParamSchema, 'params');

// Orden de cada ruta: quien eres -> que puedes hacer -> los datos son validos -> controlador.
router.get('/', getAllCourses);
router.get('/:id', id, getCourseById);
router.post('/', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), validate(createCourseSchema), createCourse);
router.put('/:id', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), id, validate(updateCourseSchema), updateCourse);
router.delete('/:id', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), id, deleteCourse);

export default router;
