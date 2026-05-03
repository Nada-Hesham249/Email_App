const { Worker } = require("bullmq");
const IORedis = require("ioredis");
const { sendMail } = require("../services/emailService");
const prisma = require("../config/DB");

const connection = new IORedis();

const worker = new Worker(
  "emailQueue",
  async (job) => {
    if (job.name === "sendSingleEmail") {
      const { email, subject, body, memberId } = job.data;

      try {
        await sendMail({
          to: email,
          subject,
          text: body,
        });

        await prisma.emailLog.create({
          data: {
            memberId,
            subject,
            body,
            status: "SENT",
          },
        });
      } catch (error) {
        await prisma.emailLog.create({
          data: {
            memberId,
            subject,
            body,
            status: "FAILED",
          },
        });

        throw error;
      }
    }
  },
  {
    connection,
    concurrency: 5,
  }
);

worker.on('completed', job => {
  console.log(`${job.id} has completed!`);
});

worker.on('failed', (job, err) => {
  console.log(`${job.id} has failed with ${err.message}`);
});