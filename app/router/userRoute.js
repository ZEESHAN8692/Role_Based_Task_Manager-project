import express from "express";
import auth from "../middleware/auth.js";
import permit from "../middleware/role.js";
import userController from "../controller/userController.js";

const router = express.Router();

// GET all users
router.get("/", auth, permit("superadmin", "admin"), userController.getAllUsers);

// Change user role
router.patch("/:id/role", auth, permit("superadmin"), userController.changeRole);

// Activate/Deactivate
router.patch(
  "/:id/status",
  auth,
  permit("superadmin"),
  userController.changeStatus
);

router.post(
  "/assign",
  auth,
  permit("superadmin", "admin"),
  userController.assignEmployee
);

export default router;

