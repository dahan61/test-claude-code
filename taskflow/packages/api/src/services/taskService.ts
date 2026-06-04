import { prisma } from "../lib/prisma";
import { CreateTaskInput, UpdateTaskInput } from "@taskflow/types";

export const taskService = {
  async findByProject(projectId: number) {
    return prisma.task.findMany({
      where: { projectId },
      orderBy: { createdAt: "desc" },
    });
  },

  async findById(id: number) {
    return prisma.task.findUnique({
      where: { id },
      include: { project: true },
    });
  },

  async create(input: CreateTaskInput) {
    return prisma.task.create({
      data: input,
    });
  },

  async update(id: number, input: UpdateTaskInput) {
    return prisma.task.update({
      where: { id },
      data: input,
    });
  },

  async delete(id: number) {
    return prisma.task.delete({
      where: { id },
    });
  },
};
