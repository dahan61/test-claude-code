import { prisma } from "../lib/prisma";
import { CreateProjectInput } from "@taskflow/types";

export const projectService = {
  async findAll() {
    return prisma.project.findMany({
      include: { _count: { select: { tasks: true } } },
      orderBy: { createdAt: "desc" },
    });
  },

  async findById(id: number) {
    return prisma.project.findUnique({
      where: { id },
      include: { tasks: true },
    });
  },

  async create(input: CreateProjectInput) {
    return prisma.project.create({
      data: input,
    });
  },

  async delete(id: number) {
    return prisma.project.delete({
      where: { id },
    });
  },

  async getStats(id: number) {
    const project = await prisma.project.findUnique({
      where: { id },
      select: { id: true, name: true },
    });
    if (!project) return null;

    const counts = await prisma.task.groupBy({
      by: ["status"],
      where: { projectId: id },
      _count: { status: true },
    });

    const tasksByStatus = { todo: 0, "in-progress": 0, done: 0 };
    for (const row of counts) {
      if (row.status in tasksByStatus) {
        tasksByStatus[row.status as keyof typeof tasksByStatus] = row._count.status;
      }
    }

    return {
      projectId: project.id,
      projectName: project.name,
      tasksByStatus,
    };
  },

  async getDashboard() {
    const projects = await prisma.project.findMany({
      include: { tasks: true },
    });

    return projects.map((p) => {
      const tasksByStatus = { todo: 0, "in-progress": 0, done: 0 };
      for (const task of p.tasks) {
        if (task.status in tasksByStatus) {
          tasksByStatus[task.status as keyof typeof tasksByStatus]++;
        }
      }
      return {
        projectId: p.id,
        projectName: p.name,
        tasksByStatus,
      };
    });
  },
};
