import { z } from "zod";

// ── Priority ──
export const Priority = z.enum(["low", "medium", "high"]);
export type Priority = z.infer<typeof Priority>;

// ── Task Status ──
export const TaskStatus = z.enum(["todo", "in-progress", "done"]);
export type TaskStatus = z.infer<typeof TaskStatus>;

// ── Project ──
export interface Project {
  id: number;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export const CreateProjectSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(500).optional(),
});
export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;

// ── Task ──
export interface Task {
  id: number;
  title: string;
  description: string | null;
  priority: Priority;
  status: TaskStatus;
  dueDate: string | null;
  assignee: string | null;
  projectId: number;
  createdAt: string;
  updatedAt: string;
}

export const CreateTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().max(1000).optional(),
  priority: Priority.default("medium"),
  status: TaskStatus.default("todo"),
  dueDate: z.string().datetime().optional().nullable(),
  assignee: z.string().min(1).max(100).optional().nullable(),
  projectId: z.number().int().positive("Project ID is required"),
});
export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;

export const UpdateTaskSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(1000).optional().nullable(),
  priority: Priority.optional(),
  status: TaskStatus.optional(),
  dueDate: z.string().datetime().optional().nullable(),
  assignee: z.string().min(1).max(100).optional().nullable(),
});
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;

// ── Dashboard ──
export interface ProjectDashboard {
  projectId: number;
  projectName: string;
  tasksByStatus: {
    todo: number;
    "in-progress": number;
    done: number;
  };
}

// ── API Responses ──
export interface ApiError {
  error: string;
  details?: unknown;
}
