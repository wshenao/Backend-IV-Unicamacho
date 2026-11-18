import { Router } from 'express';
import {
  getAllInstructors,
  getInstructorById,
  createInstructor,
  updateInstructor,
  deleteInstructor,
} from '../controllers/instructor.controller';
import { requireAuth, requireRole } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', getAllInstructors);
router.get('/:id', getInstructorById);
// Solo el ADMIN administra instructores.
router.post('/', requireAuth, requireRole('ADMIN'), createInstructor);
router.put('/:id', requireAuth, requireRole('ADMIN'), updateInstructor);
router.delete('/:id', requireAuth, requireRole('ADMIN'), deleteInstructor);

export default router;
