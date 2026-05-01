import { TaskRepository } from "@/repositories/task.repository";
import { Priority, TaskStatus } from "@/generated/prisma/enums";

export async function CreateTaskService(
  userId: string,
  data: {
    title: string;
    description?: string;
    status?: TaskStatus;
    priority?: Priority;
    dueDate?: string;
  }
) {
  const taskRepository = new TaskRepository();

  try {
    if (!data.title || data.title.trim() === "") {
      return { code: 400, status: "error", message: "Title is required" };
    }

    const task = await taskRepository.create({
      userId,
      title: data.title.trim(),
      description: data.description,
      status: data.status || TaskStatus.PENDING,
      priority: data.priority || Priority.MEDIUM,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    });

    return {
      code: 201,
      status: "success",
      message: "Task created successfully",
      data: { task },
    };
  } catch (error) {
    console.error("CreateTaskService error", error);
    return { code: 500, status: "error", message: "Unable to create task" };
  }
}