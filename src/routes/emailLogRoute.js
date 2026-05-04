const express = require("express");
const router = express.Router();

const validate = require("../middlewares/validate");
const {
  createEmailLogSchema,
} = require("../validators/emailLogValidator");


const {
  createEmailLog,
  getAllEmailLogs,
  getEmailLogById,
  deleteEmailLog,
} = require("../controllers/emailLogController");

const authMiddleware = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/rbac.middleware");

/**
 * @swagger
 * /api/emaillog:
 *   post:
 *     summary: Create email log
 *     tags: [EmailLog]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subject
 *               - body
 *               - memberId
 *             properties:
 *               subject:
 *                 type: string
 *                 example: Welcome Email
 *               body:
 *                 type: string
 *                 example: Hello, welcome to our system
 *               memberId:
 *                 type: string
 *                 example: clx123abc456
 *     responses:
 *       200:
 *         description: Email log created successfully
 */
router.post(
  "/emaillog",
  authMiddleware,
  authorizeRoles("High Board", "Committee Head"),
  validate(createEmailLogSchema),
  createEmailLog
);

/**
 * @swagger
 * /api/emaillog:
 *   get:
 *     summary: Get all email logs
 *     tags: [EmailLog]
 *     responses:
 *       200:
 *         description: Email logs fetched successfully
 */
router.get("/emaillog", getAllEmailLogs);

/**
 * @swagger
 * /api/emaillog/{id}:
 *   get:
 *     summary: Get email log by ID
 *     tags: [EmailLog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Email log ID
 *     responses:
 *       200:
 *         description: Email log fetched successfully
 *       404:
 *         description: Email log not found
 */

router.get("/emaillog/:id", getEmailLogById);

/**
 * @swagger
 * /api/emaillog/{id}:
 *   delete:
 *     summary: Delete email log by ID
 *     tags: [EmailLog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Email log ID
 *     responses:
 *       200:
 *         description: Email log deleted successfully
 *       404:
 *         description: Email log not found
 */
router.delete(
   "/emaillog/:id",
   authMiddleware,
   authorizeRoles("High Board"),
   deleteEmailLog);

module.exports = router;