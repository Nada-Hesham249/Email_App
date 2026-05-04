const { addBulkEmailJob } = require("../services/queueService");

const sendEmails = async (req, res) => {
  const { recipients, subject, body, memberId } = req.body;

  if (!recipients || !subject || !body) {
    return res.status(400).json({ message: "Missing fields" });
  }

  await addBulkEmailJob({ recipients, subject, body, memberId });

  res.json({
    message: "Emails are being processed",
  });
};

module.exports = { sendEmails };