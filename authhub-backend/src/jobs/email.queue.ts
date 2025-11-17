import { Queue } from "bullmq";
import { connection } from "./redis.connection";
import dotenv from "dotenv";
dotenv.config();

export const emailQueue = new Queue("email-queue", { connection });
