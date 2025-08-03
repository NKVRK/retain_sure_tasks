import { shortenUrlService,redirectService,getStatsService } from '../services/urlService.js';
import { isReachable } from '../middlewares/isUrlReachable.js';

export const shortenurl = async (req, res) => {
    const { longUrl } = req.body;
    const shortCode = await shortenUrlService(longUrl);
    if (shortCode) res.json({ shortCode });
    else res.status(400).json({ error: 'Invalid URL format' });
}

export const redirectUrl = async (req, res) => {
    const { shortCode } = req.params;
    const longUrl = redirectService(shortCode);
    if (longUrl) {
        const reachable = await isReachable(longUrl);
        if (reachable) {
            res.redirect(longUrl);
        } else {
            res.status(400).json({ error: 'URL is not reachable' });
        }
    } else {
        res.status(404).json({ error: 'Short URL not found' });
    }
}

export const getAnalytics = (req, res) => {
    const { shortCode } = req.params;
    const stats = getStatsService(shortCode);
    if (stats) {
        res.json(stats);
    } else {
        res.status(404).json({ error: 'Short URL not found' });
    }
}
