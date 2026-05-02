const express = require("express");
const router = express.Router();

const {
  createCommittee,
  getAllCommittees,
  getCommitteeById,
  updateCommittee,
  deleteCommittee,
} = require("../controllers/committeeController");

router.post("/committee", createCommittee);
router.get("/committee", getAllCommittees);
router.get("/committee/:id", getCommitteeById);
router.put("/committee/:id", updateCommittee);
router.delete("/committee/:id", deleteCommittee);

module.exports = router;