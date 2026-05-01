import { Router } from "express";
import { TaskController } from "@/controllers/task.controller";
import { authenticate } from "@/middlewares/task-auth-middleware";
import { validateSchema } from "@/middlewares/validate-schema";
import { createTaskSchema, updateTaskSchema } from "@/schema/task";

const router = Router();
const taskController = new TaskController();

// All task routes require authentication
router.use(authenticate);

// GET /api/task/v1/stats - Get task statistics (before /:id to avoid conflict)
router.get("/v1/stats", taskController.getStats);

// GET /api/task/v1/ - Get all tasks for authenticated user
router.get("/v1/", taskController.getAll);

// GET /api/task/v1/:id - Get single task
router.get("/v1/:id", taskController.getOne);

// POST /api/task/v1/ - Create new task
router.post("/v1/", validateSchema(createTaskSchema), taskController.create);

// PUT /api/task/v1/:id - Update task
router.put("/v1/:id", validateSchema(updateTaskSchema), taskController.update);

// DELETE /api/task/v1/:id - Delete task
router.delete("/v1/:id", taskController.delete);

export default router;