import { Router } from 'express';
import { body } from 'express-validator';
import { datasetController } from '../controllers/datasetController';
import { authenticate } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { validateRequest } from '../middleware/validation';

const router = Router();

// All dataset routes require authentication
router.use(authenticate);

router.post('/upload', upload.single('file'), datasetController.upload);
router.post('/demo', datasetController.loadDemo);
router.get('/', datasetController.list);
router.get('/:id', datasetController.getById);
router.get('/:id/profile', datasetController.getProfile);
router.get('/:id/rows', datasetController.getRows);
router.put(
  '/:id',
  [body('name').optional().trim().notEmpty().withMessage('Name cannot be empty')],
  validateRequest,
  datasetController.update
);
router.delete('/:id', datasetController.delete);

export default router;
