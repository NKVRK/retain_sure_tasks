import { urlMapping, getLock, setLock } from "../db.js";

export const save = async (shortCode, longUrl) => {

    await getLock();  // Wait for the current lock to be resolved
    setLock();  // Set the new lock for this operation
    urlMapping[shortCode] = { longUrl, clickCount: 0, timestamp: Date.now() };
    
}


export const get = (shortCode) => {
    return urlMapping[shortCode];
};

export const incrementClick = (shortCode) => {
    if (urlMapping[shortCode]) {
        urlMapping[shortCode].clickCount += 1;
    }
};