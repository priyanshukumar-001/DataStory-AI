import { Router } from 'express';
import { body } from 'express-validator';
import { storyController } from '../controllers/storyController';
import { authenticate } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [body('analysisId').notEmpty().withMessage('analysisId is required')],
  validateRequest,
  storyController.generate
);

router.get('/', storyController.list);
router.get('/:id', storyController.getById);
router.put('/:id', storyController.update);
router.delete('/:id', storyController.delete);

export default router;
