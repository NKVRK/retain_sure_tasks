import { Router } from 'express';
const router = Router();
import { shortenurl, redirectUrl, getAnalytics } from '../controllers/urlController.js';

router.post('/api/shorten', shortenurl);
router.get('/:shortCode', redirectUrl);
router.get('/api/stats/:shortCode', getAnalytics);

export default router;
