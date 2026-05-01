import { Router } from "express";
import authRoutes from "./auth.routes";
import taskRoutes from "./task.routes";

const router = Router();

// Auth Endpoints
router.use("/auth", authRoutes);

// Task Endpoints
router.use("/task", taskRoutes);

// Blog Endpoints (future)
// router.use("/blog", blogRoutes);

// Knowledge Base Endpoints (future)
// router.use("/knowledgebase", knowledgeBaseRoutes);

// AI Endpoints (future)
// router.use("/ai", aiRoutes);

export default router;