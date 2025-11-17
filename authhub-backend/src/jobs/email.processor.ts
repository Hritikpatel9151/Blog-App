import { Worker } from "bullmq";
import { transporter } from "../config/nodemailer";
import { connection } from "./redis.connection";
import winston from "../utils/logger";

export const emailWorker = new Worker(
  "email-queue",
  async (job) => {
    const { to, subject, text,html } = job.data;

    winston.info(`📩 Processing email to ${to}`);

    await transporter.sendMail({
      from: `"AuthHub" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html
    });

    winston.info(`✅ Email sent to ${to}`);
  },
  { connection }
);

// Log success/failure explicitly
emailWorker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} completed: ${job.name}`);
});

emailWorker.on("failed", (job, err) => {
  console.error(`❌ Job ${job?.id} failed: ${err.message}`);
});
