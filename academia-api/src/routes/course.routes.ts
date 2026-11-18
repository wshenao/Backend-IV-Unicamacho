import { Router } from "express";
import {
    getAllCourses, getCourseById, createCourse, updateCourse, deleteCourse }
    from '../controllers/course.controller';
import { requireAuth, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// Lectura: publica.
router.get('/', getAllCourses);
router.get('/:id', getCourseById);

// Escritura: primero requireAuth (quien eres), despues requireRole (que puedes hacer).
// El dueno del curso se revisa en el Service.
router.post('/', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), createCourse);
router.put('/:id', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), updateCourse);
router.delete('/:id', requireAuth, requireRole('INSTRUCTOR', 'ADMIN'), deleteCourse);

export default router;
