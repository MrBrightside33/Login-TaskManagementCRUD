import { TaskRepository } from "@/repositories/task.repository";

export async function GetTaskStatsService(userId: string) {
  const taskRepository = new TaskRepository();

  try {
    const stats = await taskRepository.getStatsByUser(userId);

    return {
      code: 200,
      status: "success",
      message: "Task stats retrieved successfully",
      data: { stats },
    };
  } catch (error) {
    console.error("GetTaskStatsService error", error);
    return { code: 500, status: "error", message: "Unable to retrieve stats" };
  }
}