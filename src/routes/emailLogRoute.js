const express = require("express");
const router = express.Router();

const validate = require("../middleware/validate");
const {
  createEmailLogSchema,
} = require("../validators/emailLogValidator");

const {
  createEmailLog,
  getAllEmailLogs,
  getEmailLogById,
  deleteEmailLog,
} = require("../controllers/emailLogController");

router.post(
  "/emaillog",
  validate(createEmailLogSchema),
  createEmailLog
);

router.get("/emaillog", getAllEmailLogs);

router.get("/emaillog/:id", getEmailLogById);

router.delete("/emaillog/:id", deleteEmailLog);

module.exports = router;