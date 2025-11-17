import { createClient } from 'redis';

const redis = createClient({
  url: process.env.REDIS_URL
});

redis.on('error', (err: any) => console.error('❌ Redis error:', err));
redis.on('connect', () => console.log('✅ Redis connected'));

await redis.connect();

export default redis;
