import { TaskRepository } from "@/repositories/task.repository";

export async function DeleteTaskService(userId: string, taskId: string) {
  const taskRepository = new TaskRepository();

  try {
    // Check task exists and belongs to the authenticated user
    const existing = await taskRepository.findByIdAndUser(taskId, userId);
    if (!existing) {
      return { code: 404, status: "error", message: "Task not found" };
    }

    await taskRepository.delete(taskId);

    return {
      code: 200,
      status: "success",
      message: "Task deleted successfully",
    };
  } catch (error) {
    console.error("DeleteTaskService error", error);
    return { code: 500, status: "error", message: "Unable to delete task" };
  }
}