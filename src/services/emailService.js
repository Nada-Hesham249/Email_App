const { transporter } = require("./emailTransporter");
const { renderTemplate } = require("../utils/templateEngine");

async function sendMail({ to, subject, text, html, attachments }) {
  const result = await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    text,
    html,
    attachments,
  });

  return { success: true, messageId: result.messageId };
}

async function sendBulk({ recipients, subject, text, html, attachments }) {
  let sent = 0;
  const failed = [];

  for (const recipient of recipients) {
    try {
      await sendMail({ to: recipient, subject, text, html, attachments });
      sent++;
    } catch (error) {
      failed.push({ recipient, error: error.message });
    }
  }

  return { total: recipients.length, sent, failed };
}

async function sendTemplate({
  to,
  subject,
  templateName,
  templateData,
  attachments,
}) {
  const html = renderTemplate(templateName, templateData);
  return sendMail({ to, subject, html, attachments });
}

module.exports = { sendMail, sendBulk, sendTemplate };
