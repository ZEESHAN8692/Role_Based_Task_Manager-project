import express from "express";
import auth from "../middleware/auth.js";
import permit from "../middleware/role.js";
import taskController from "../controller/taskController.js";
const router = express.Router();

// Create task → manager, superadmin (admin cannot assign directly)
router.post(
  "/",
  auth,
  permit("superadmin", "admin", "manager"),
  taskController.createTask
);

// Get all tasks → depends on role
router.get(
  "/",
  auth,
  permit("superadmin", "admin", "manager", "employee"),
  taskController.getTasks
);

// Get task by ID
router.get(
  "/:id",
  auth,
  permit("superadmin", "admin", "manager", "employee"),
  taskController.getTaskById
);

// Update task
router.patch(
  "/:id",
  auth,
  permit("superadmin", "admin", "manager", "employee"),
  taskController.updateTask
);

// Delete task
router.delete(
  "/:id",
  auth,
  permit("superadmin", "admin", "manager"),
  taskController.deleteTask
);

export default router;

