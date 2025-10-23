import { Router } from 'express';
import ContentController from '../controllers/contentController';

const router = Router();
const contentController = new ContentController();

router.post('/content', contentController.createContent);
router.get('/content', contentController.getAllContent);
router.get('/content/:id', contentController.getContentById);
router.put('/content/:id', contentController.updateContent);
router.delete('/content/:id', contentController.deleteContent);

export default router;