import { TaskRepository } from "@/repositories/task.repository";
import { Priority, TaskStatus } from "@/generated/prisma/enums";

export async function GetTasksService(
  userId: string,
  options: {
    page?: number;
    limit?: number;
    status?: TaskStatus;
    priority?: Priority;
  } = {}
) {
  const taskRepository = new TaskRepository();

  try {
    const result = await taskRepository.findAllByUser(userId, options);

    return {
      code: 200,
      status: "success",
      message: "Tasks retrieved successfully",
      data: result,
    };
  } catch (error) {
    console.error("GetTasksService error", error);
    return { code: 500, status: "error", message: "Unable to retrieve tasks" };
  }
}