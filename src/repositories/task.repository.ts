import { prisma } from "@/lib/prisma";
import { TaskStatus, Priority } from "@/generated/prisma/enums";

export class TaskRepository {
  // Create a new task for a user
  async create(data: {
    userId: string;
    title: string;
    description?: string;
    status?: TaskStatus;
    priority?: Priority;
    dueDate?: Date;
  }) {
    return prisma.task.create({
      data,
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
      },
    });
  }

  // Get all tasks for a specific user (with pagination)
  async findAllByUser(
    userId: string,
    options: {
      page?: number;
      limit?: number;
      status?: TaskStatus;
      priority?: Priority;
    } = {}
  ) {
    const { page = 1, limit = 10, status, priority } = options;
    const skip = (page - 1) * limit;

    const where = {
      userId,
      ...(status && { status }),
      ...(priority && { priority }),
    };

    // Separate queries instead of $transaction (Neon pooled connection fix)
    const tasks = await prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
      },
    });

    const total = await prisma.task.count({ where });

    return {
      tasks,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get a single task by ID
  async findById(id: string) {
    return prisma.task.findFirst({
      where: { id },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
      },
    });
  }

  // Get a single task by ID and userId (ensures ownership)
  async findByIdAndUser(id: string, userId: string) {
    return prisma.task.findFirst({
      where: { id, userId },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
      },
    });
  }

  // Update a task
  async update(
    id: string,
    data: {
      title?: string;
      description?: string;
      status?: TaskStatus;
      priority?: Priority;
      dueDate?: Date | null;
    }
  ) {
    return prisma.task.update({
      where: { id },
      data,
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
      },
    });
  }

  // Delete a task
  async delete(id: string) {
    return prisma.task.delete({ where: { id } });
  }

  // Get task statistics for a user
  async getStatsByUser(userId: string) {
    // Separate queries instead of $transaction (Neon pooled connection fix)
    const total = await prisma.task.count({ where: { userId } });
    const pending = await prisma.task.count({ where: { userId, status: TaskStatus.PENDING } });
    const inProgress = await prisma.task.count({ where: { userId, status: TaskStatus.IN_PROGRESS } });
    const completed = await prisma.task.count({ where: { userId, status: TaskStatus.COMPLETED } });
    const cancelled = await prisma.task.count({ where: { userId, status: TaskStatus.CANCELLED } });

    return { total, pending, inProgress, completed, cancelled };
  }
}