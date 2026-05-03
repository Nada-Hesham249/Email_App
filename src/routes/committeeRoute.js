const express = require("express");
const router = express.Router();

const validate = require("../middleware/validate");
const {
  createCommitteeSchema,
  updateCommitteeSchema,
} = require("../validators/committeeValidator");

const {
  createCommittee,
  getAllCommittees,
  getCommitteeById,
  updateCommittee,
  deleteCommittee,
} = require("../controllers/committeeController");

router.post(
  "/committee",
  validate(createCommitteeSchema),
  createCommittee
);

router.get("/committee", getAllCommittees);

router.get("/committee/:id", getCommitteeById);

router.put(
  "/committee/:id",
  validate(updateCommitteeSchema),
  updateCommittee
);

router.delete("/committee/:id", deleteCommittee);

module.exports = router;