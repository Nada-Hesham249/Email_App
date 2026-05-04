const express = require("express");
const router = express.Router();

const validate = require("../middlewares/validate");
const {
  createCommitteeSchema,
  updateCommitteeSchema,
} = require("../validators/committeeValidator");

const authMiddleware = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/rbac.middleware");


const {
  createCommittee,
  getAllCommittees,
  getCommitteeById,
  updateCommittee,
  deleteCommittee,
} = require("../controllers/committeeController");

/**
 * @swagger
 * /api/committee:
 *   post:
 *     summary: Create committee
 *     tags: [Committee]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: HR Committee
 *               description:
 *                 type: string
 *                 example: Handles HR operations
 *     responses:
 *       200:
 *         description: Committee created successfully
 */

router.post(
  "/committee",
  authMiddleware,
  authorizeRoles("High Board"),
  validate(createCommitteeSchema),
  createCommittee
);

/**
 * @swagger
 * /api/committee:
 *   get:
 *     summary: Get all committees
 *     tags: [Committee]
 *     responses:
 *       200:
 *         description: Committees fetched successfully
 */

router.get("/committee", getAllCommittees);

/**
 * @swagger
 * /api/committee/{id}:
 *   get:
 *     summary: Get committee by ID
 *     tags: [Committee]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Committee fetched successfully
 */

router.get("/committee/:id", getCommitteeById);

/**
 * @swagger
 * /api/committee/{id}:
 *   put:
 *     summary: Update committee by ID
 *     tags: [Committee]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: HR Committee
 *               description:
 *                 type: string
 *                 example: Handles HR operations
 *     responses:
 *       200:
 *         description: Committee updated successfully
 */

router.put(
  "/committee/:id",
  authMiddleware,
  authorizeRoles("High Board"),
  validate(updateCommitteeSchema),
  updateCommittee
);

/**
 * @swagger
 * /api/committee/{id}:
 *   delete:
 *     summary: Delete committee by ID
 *     tags: [Committee]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Committee deleted successfully
 */

router.delete(
  "/committee/:id",
  authMiddleware,
  authorizeRoles("High Board"),
  deleteCommittee
);

module.exports = router;