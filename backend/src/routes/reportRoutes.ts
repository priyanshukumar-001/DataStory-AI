import { Router } from 'express';
import { body } from 'express-validator';
import { reportController } from '../controllers/reportController';
import { authenticate } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [body('analysisId').notEmpty().withMessage('analysisId is required')],
  validateRequest,
  reportController.generate
);

router.get('/', reportController.list);
router.get('/:id', reportController.getById);
router.delete('/:id', reportController.delete);

export default router;
