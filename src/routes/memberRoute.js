const express = require("express");
const router = express.Router();

const memberController = require("../controllers/memberController.js");
const authMiddleware = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/rbac.middleware");

const validate = require("../middlewares/validate.js");
const { createMemberSchema, updateMemberSchema } = require("../validators/memberValidator.js");

router.post(
    "/members",
    authMiddleware,
    authorizeRoles("High Board"),
    validate(createMemberSchema), 
    memberController.createMember
);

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


