import { save, get, incrementClick } from '../models/urlModel.js';
import isValidUrl from '../middlewares/urlValidator.js';

const ALPHANUMERIC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export const generateShortCode = () => {
    let code = '';
    for (let i = 0; i < 6; i++) {
        code += ALPHANUMERIC.charAt(Math.floor(Math.random() * ALPHANUMERIC.length));
    }
    return code;
}

export const shortenUrlService = async (longUrl) => {
    if (!isValidUrl(longUrl)) {
        return null;
    }

    let shortCode;

    while (true) {
        shortCode = generateShortCode(); 
        if (!get(shortCode)) {  
            break;  
        }
    }

    await save(shortCode, longUrl);
    
    return shortCode;
}

export const redirectService = (shortCode) =>{
    const urlData = get(shortCode);
    if (urlData) {
        incrementClick(shortCode);
        return urlData.longUrl;
    }
    return null;
}

export const getStatsService = (shortCode) =>{
    const urlData = get(shortCode);
    if (urlData) {
        return {
            clickCount: urlData.clickCount,
            createdAt: new Date(urlData.timestamp),
            originalUrl: urlData.longUrl,
        };
    }
    return null;
}
