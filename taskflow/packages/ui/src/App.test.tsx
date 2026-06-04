import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

vi.mock("./hooks/useProjects", () => ({
  useProjects: () => ({
    projects: [],
    loading: false,
    error: null,
    createProject: async () => ({} as any),
    deleteProject: async () => {},
    refresh: () => {},
  }),
}));

vi.mock("./hooks/useTasks", () => ({
  useTasks: () => ({
    tasks: [],
    loading: false,
    error: null,
    createTask: async () => ({} as any),
    updateTask: async () => ({} as any),
    deleteTask: async () => {},
    refresh: () => {},
  }),
}));

global.fetch = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve([]),
    status: 200,
  })
) as any;

describe("App", () => {
  it("renders the TaskFlow header", () => {
    render(<App />);
    const headings = screen.getAllByText("TaskFlow");
    expect(headings.length).toBeGreaterThanOrEqual(1);
  });

  it("renders with empty state message", () => {
    render(<App />);
    expect(screen.getByText(/Create a project to get started/i)).toBeDefined();
  });
});
