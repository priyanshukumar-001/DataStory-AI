import { Router } from 'express';
import { body } from 'express-validator';
import { analysisController } from '../controllers/analysisController';
import { authenticate } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [body('datasetId').notEmpty().withMessage('datasetId is required')],
  validateRequest,
  analysisController.create
);

router.get('/', analysisController.list);
router.get('/:id', analysisController.getById);
router.post('/:id/run', analysisController.rerun);
router.post('/:id/rerun', analysisController.rerun);
router.delete('/:id', analysisController.delete);

router.get('/:id/insights', analysisController.getInsights);
router.get('/:id/anomalies', analysisController.getAnomalies);
router.get('/:id/charts', analysisController.getCharts);

router.post(
  '/:id/ask',
  [body('question').trim().notEmpty().withMessage('Question cannot be empty')],
  validateRequest,
  analysisController.ask
);

router.get('/:id/questions', analysisController.getQuestions);

export default router;
