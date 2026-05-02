const express = require("express");
const router = express.Router();

const {
  createEmailLog,
  getAllEmailLogs,
  getEmailLogById,
  deleteEmailLog,
} = require("../controllers/emailLogController");

router.post("/emaillog", createEmailLog);
router.get("/emaillog", getAllEmailLogs);
router.get("/emaillog/:id", getEmailLogById);
router.delete("/emaillog/:id", deleteEmailLog);

module.exports = router;