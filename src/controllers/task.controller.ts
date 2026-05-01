import { Response } from "express";
import { AuthenticatedRequest } from "@/middlewares/task-auth-middleware";
import {
  CreateTaskService,
  GetTasksService,
  GetTaskService,
  UpdateTaskService,
  DeleteTaskService,
  GetTaskStatsService,
} from "@/services/task";
import { TaskStatus, Priority } from "@/generated/prisma/enums";

export class TaskController {
  // POST /api/task/v1/
  public create = async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.userId!;
    const { title, description, status, priority, dueDate } = req.body ?? {};

    const result = await CreateTaskService(userId, {
      title,
      description,
      status,
      priority,
      dueDate,
    });

    return res.status(result.code).json(result);
  };

  // GET /api/task/v1/
  public getAll = async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.userId!;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const status = req.query.status as TaskStatus | undefined;
    const priority = req.query.priority as Priority | undefined;

    const result = await GetTasksService(userId, {
      page,
      limit,
      status,
      priority,
    });

    return res.status(result.code).json(result);
  };

  // GET /api/task/v1/stats
  public getStats = async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.userId!;
    const result = await GetTaskStatsService(userId);
    return res.status(result.code).json(result);
  };

  // GET /api/task/v1/:id
  public getOne = async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.userId!;
    const taskId = req.params.id as string;

    const result = await GetTaskService(userId, taskId);
    return res.status(result.code).json(result);
  };

  // PUT /api/task/v1/:id
  public update = async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.userId!;
    const taskId = req.params.id as string;
    const { title, description, status, priority, dueDate } = req.body ?? {};

    const result = await UpdateTaskService(userId, taskId, {
      title,
      description,
      status,
      priority,
      dueDate,
    });

    return res.status(result.code).json(result);
  };

  // DELETE /api/task/v1/:id
  public delete = async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.userId!;
    const taskId = req.params.id as string;

    const result = await DeleteTaskService(userId, taskId);
    return res.status(result.code).json(result);
  };
}