const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController.js");

const authMiddleware = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/rbac.middleware");

const validate = require("../middleware/validate.js");
const {
  createUserSchema,
  updateUserSchema,
} = require("../validators/userValidator.js");

router.post(
  "/users",
    authMiddleware,
    authorizeRoles("High Board"),
   validate(createUserSchema), 
   userController.createUser);


router.get("/users", userController.getAllUsers);
router.get("/users/:id", userController.getUserById);

router.put(
  "/users/:id",
  authMiddleware,
  authorizeRoles("High Board"),
  validate(updateUserSchema),
  userController.updateUser
);
router.delete(
  "/users/:id",
  authMiddleware,
  authorizeRoles("High Board"),
  userController.deleteUser
);

module.exports = router;
