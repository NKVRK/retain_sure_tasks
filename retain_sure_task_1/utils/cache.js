import NodeCache from 'node-cache';

// Cache configuration (Set default TTL to 1 hour, 3600 seconds)
const userCache = new NodeCache({ stdTTL: 3600, checkperiod: 600 });

export default userCache;
