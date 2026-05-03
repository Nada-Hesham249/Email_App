const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController.js");

const validate = require("../middlewares/validate.js");
const {
  createUserSchema,
  updateUserSchema,
} = require("../validators/userValidator.js");

router.post("/users", validate(createUserSchema), userController.createUser);
router.get("/users", userController.getAllUsers);
router.get("/users/:id", userController.getUserById);
router.put("/users/:id", validate(updateUserSchema), userController.updateUser);
router.delete("/users/:id", userController.deleteUser);

module.exports = router;
