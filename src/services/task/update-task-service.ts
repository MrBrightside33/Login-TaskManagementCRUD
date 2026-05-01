import { TaskRepository } from "@/repositories/task.repository";
import { Priority, TaskStatus } from "@/generated/prisma/enums";

export async function UpdateTaskService(
  userId: string,
  taskId: string,
  data: {
    title?: string;
    description?: string;
    status?: TaskStatus;
    priority?: Priority;
    dueDate?: string | null;
  }
) {
  const taskRepository = new TaskRepository();

  try {
    // Check task exists and belongs to the authenticated user
    const existing = await taskRepository.findByIdAndUser(taskId, userId);
    if (!existing) {
      return { code: 404, status: "error", message: "Task not found" };
    }

    // Build update data
    const updateData: any = {};
    if (data.title !== undefined) updateData.title = data.title.trim();
    if (data.description !== undefined) updateData.description = data.description;
    if (data.status !== undefined) updateData.status = data.status;
    if (data.priority !== undefined) updateData.priority = data.priority;
    if (data.dueDate !== undefined) {
      updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
    }

    const task = await taskRepository.update(taskId, updateData);

    return {
      code: 200,
      status: "success",
      message: "Task updated successfully",
      data: { task },
    };
  } catch (error) {
    console.error("UpdateTaskService error", error);
    return { code: 500, status: "error", message: "Unable to update task" };
  }
}