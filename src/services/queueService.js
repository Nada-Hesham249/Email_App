const { emailQueue } = require("../config/emailQueue");

const addBulkEmailJob = async ({ recipients, subject, body, memberId }) => {
  for (const email of recipients) {
    await emailQueue.add(
      "sendSingleEmail",
      {
        email,
        subject,
        body,
        memberId,
      },
      {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 2000,
        },
      }
    );
  }
};

module.exports = { addBulkEmailJob };