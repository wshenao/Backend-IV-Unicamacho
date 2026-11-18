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

router.get('/', getAllInstructors);
router.get('/:id', id, getInstructorById);
// Solo el ADMIN administra instructores.
router.post('/', requireAuth, requireRole('ADMIN'), validate(createInstructorSchema), createInstructor);
router.put('/:id', requireAuth, requireRole('ADMIN'), id, validate(updateInstructorSchema), updateInstructor);
router.delete('/:id', requireAuth, requireRole('ADMIN'), id, deleteInstructor);

export default router;
