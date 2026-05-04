const express = require("express");
const router = express.Router();

const memberController = require("../controllers/memberController.js");
const authMiddleware = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/rbac.middleware");
const upload = require("../config/multer.js");

const validate = require("../middlewares/validate.js");
const { createMemberSchema, updateMemberSchema } = require("../validators/memberValidator.js");

/**
 * @swagger
* /api/members/import:
 *   post:
 *     tags:
 *       - Members
 *     summary: Bulk import members from CSV file
 *     description: Upload a CSV file to bulk import members into a committee. The CSV should contain columns for name, email, phone (optional), and status (optional).
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *               - committeeId
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: CSV file with member data
 *               committeeId:
 *                 type: string
 *                 description: ID of the committee to import members into
 *     responses:
 *       200:
 *         description: Bulk import completed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     imported:
 *                       type: number
 *                       description: Number of members successfully imported
 *                     skipped:
 *                       type: number
 *                       description: Number of members skipped (duplicates)
 *                     errors:
 *                       type: array
 *                       description: List of validation errors if any
 *       400:
 *         description: Bad request - missing file or committeeId
 *       404:
 *         description: Committee not found
 */
router.post("/members/import", upload.single("file"), memberController.bulkImport);

router.post("/members", validate(createMemberSchema),authorizeRoles("High Board"), memberController.createMember);
router.get("/members", memberController.getAllMembers);

router.get("/members/:id", memberController.getMemberById);
router.put(
    "/members/:id", 
    authMiddleware,
    authorizeRoles("High Board"),
    validate(updateMemberSchema), 
    memberController.updateMember
);
    // validate(updateMemberSchema), memberController.updateMember);
router.delete(
    "/members/:id", 
    authMiddleware,
    authorizeRoles("High Board"),
    memberController.deleteMember
);

module.exports = router;


