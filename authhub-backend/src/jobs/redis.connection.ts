import { RedisOptions } from "ioredis"; 

// Use RedisOptions directly if BullMQ should manage the connection
export const connection: RedisOptions = {
  host: process.env.REDIS_HOST || "localhost", 
  port: parseInt(process.env.REDIS_PORT || "6379", 10), 
  password: process.env.REDIS_PASSWORD || undefined, 
  maxRetriesPerRequest: null, // Important for long-lived connections (BullMQ context)
};


