const express = require("express");
const router = express.Router();

const memberController = require("../controllers/memberController.js");

const validate = require("../middlewares/validate.js");
const { createMemberSchema, updateMemberSchema } = require("../validators/memberValidator.js");

router.post("/members", validate(createMemberSchema), memberController.createMember);
router.get("/members", memberController.getAllMembers);
router.get("/members/:id", memberController.getMemberById);
router.put("/members/:id", validate(updateMemberSchema), memberController.updateMember);
router.delete("/members/:id", memberController.deleteMember);

module.exports = router;


