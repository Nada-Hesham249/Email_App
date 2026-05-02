const prisma = require("../config/DB");


// CREATE Email Log (when sending email)
async function createEmailLog(req, res) {
  try {
    const { memberId, subject, body, status } = req.body;

    const emailLog = await prisma.emailLog.create({
      data: {
        memberId,
        subject,
        body,
        status, 
      },
    });

    res.status(201).json(emailLog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// GET ALL Email Logs
async function getAllEmailLogs(req, res) {
  try {
    const logs = await prisma.emailLog.findMany({
      include: {
        member: true, 
      },
      orderBy: {
        sentAt: "desc",
      },
    });

    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// GET Email Log BY ID
async function getEmailLogById(req, res) {
  try {
    const { id } = req.params;

    const log = await prisma.emailLog.findUnique({
      where: { id },
      include: {
        member: true,
      },
    });

    if (!log) {
      return res.status(404).json({ message: "Email log not found" });
    }

    res.json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// DELETE Email Log
async function deleteEmailLog(req, res) {
  try {
    const { id } = req.params;

    await prisma.emailLog.delete({
      where: { id },
    });

    res.json({ message: "Email log deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


// EXPORT
module.exports = {
  createEmailLog,
  getAllEmailLogs,
  getEmailLogById,
  deleteEmailLog,
};