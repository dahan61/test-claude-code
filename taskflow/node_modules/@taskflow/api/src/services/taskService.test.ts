import { describe, it, expect, vi, beforeEach } from "vitest";
import { taskService } from "./taskService";

vi.mock("../lib/prisma", () => ({
  prisma: {
    task: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

import { prisma } from "../lib/prisma";

const mockedPrisma = vi.mocked(prisma);

describe("taskService", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe("findByProject", () => {
    it("returns tasks for a given project ordered by createdAt desc", async () => {
      const mockTasks = [
        { id: 2, title: "Task 2", projectId: 1 },
        { id: 1, title: "Task 1", projectId: 1 },
      ];
      mockedPrisma.task.findMany.mockResolvedValue(mockTasks as any);

      const result = await taskService.findByProject(1);

      expect(result).toEqual(mockTasks);
      expect(mockedPrisma.task.findMany).toHaveBeenCalledWith({
        where: { projectId: 1 },
        orderBy: { createdAt: "desc" },
      });
    });

    it("returns empty array when no tasks exist for project", async () => {
      mockedPrisma.task.findMany.mockResolvedValue([]);

      const result = await taskService.findByProject(999);

      expect(result).toEqual([]);
    });
  });

  describe("findById", () => {
    it("returns task with project relation", async () => {
      const mockTask = {
        id: 1,
        title: "Test task",
        project: { id: 1, name: "Project" },
      };
      mockedPrisma.task.findUnique.mockResolvedValue(mockTask as any);

      const result = await taskService.findById(1);

      expect(result).toEqual(mockTask);
      expect(mockedPrisma.task.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
        include: { project: true },
      });
    });

    it("returns null for non-existent task", async () => {
      mockedPrisma.task.findUnique.mockResolvedValue(null);

      const result = await taskService.findById(999);

      expect(result).toBeNull();
    });
  });

  describe("create", () => {
    it("creates a task with validated input", async () => {
      const input = {
        title: "New task",
        priority: "high" as const,
        status: "todo" as const,
        projectId: 1,
      };
      const mockCreated = { id: 1, ...input };
      mockedPrisma.task.create.mockResolvedValue(mockCreated as any);

      const result = await taskService.create(input);

      expect(result).toEqual(mockCreated);
      expect(mockedPrisma.task.create).toHaveBeenCalledWith({ data: input });
    });

    it("creates task with all optional fields", async () => {
      const input = {
        title: "Full task",
        description: "Detailed description",
        priority: "medium" as const,
        status: "in-progress" as const,
        dueDate: "2026-06-15T00:00:00.000Z",
        assignee: "Alice",
        projectId: 1,
      };
      mockedPrisma.task.create.mockResolvedValue({ id: 1, ...input } as any);

      const result = await taskService.create(input);

      expect(result.title).toBe("Full task");
      expect(result.assignee).toBe("Alice");
    });
  });

  describe("update", () => {
    it("updates task with partial input", async () => {
      const mockUpdated = { id: 1, title: "Updated", status: "done" };
      mockedPrisma.task.update.mockResolvedValue(mockUpdated as any);

      const result = await taskService.update(1, {
        title: "Updated",
        status: "done",
      });

      expect(result).toEqual(mockUpdated);
      expect(mockedPrisma.task.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { title: "Updated", status: "done" },
      });
    });

    it("updates status only", async () => {
      mockedPrisma.task.update.mockResolvedValue({ id: 1, status: "in-progress" } as any);

      const result = await taskService.update(1, { status: "in-progress" });

      expect(result.status).toBe("in-progress");
    });
  });

  describe("delete", () => {
    it("deletes a task by id", async () => {
      mockedPrisma.task.delete.mockResolvedValue({ id: 1 } as any);

      const result = await taskService.delete(1);

      expect(result).toEqual({ id: 1 });
      expect(mockedPrisma.task.delete).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it("propagates error for non-existent task", async () => {
      mockedPrisma.task.delete.mockRejectedValue(new Error("Record not found"));

      await expect(taskService.delete(999)).rejects.toThrow("Record not found");
    });
  });
});
