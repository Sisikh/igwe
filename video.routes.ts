import { Router } from 'express';
import * as videoController from '../controllers/video.controller';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.post('/', authMiddleware, videoController.createVideo);
router.get('/', authMiddleware, videoController.getVideos);
router.get('/:id', authMiddleware, videoController.getVideoById);
router.patch('/:id', authMiddleware, videoController.updateVideo);
router.delete('/:id', authMiddleware, videoController.deleteVideo);

export default router;
