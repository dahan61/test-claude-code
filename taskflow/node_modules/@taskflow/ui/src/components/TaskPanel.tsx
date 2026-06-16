import { useState } from "react";
import type { Project } from "@taskflow/types";
import { useTasks } from "../hooks/useTasks";
import { TaskCard } from "./TaskCard";
import { TaskForm } from "./TaskForm";

interface TaskPanelProps {
  project: Project;
  onTaskUpdated: () => void;
}

export function TaskPanel({ project, onTaskUpdated }: TaskPanelProps) {
  const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks(project.id);
  const [showForm, setShowForm] = useState(false);

  const handleUpdate = async (id: number, input: any) => {
    await updateTask(id, input);
    onTaskUpdated();
  };

  const handleDelete = async (id: number) => {
    await deleteTask(id);
  };

  const handleCreate = async (data: any) => {
    await createTask(data);
    onTaskUpdated();
  };

  const todoCount = tasks.filter((t) => t.status === "todo").length;
  const inProgressCount = tasks.filter((t) => t.status === "in-progress").length;
  const doneCount = tasks.filter((t) => t.status === "done").length;

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-6 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">{project.name}</h2>
            {project.description && (
              <p className="text-sm text-gray-500 mt-1">{project.description}</p>
            )}
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="bg-gray-100 px-2 py-1 rounded">📋 {todoCount} todo</span>
            <span className="bg-indigo-100 px-2 py-1 rounded">⏳ {inProgressCount} in-progress</span>
            <span className="bg-green-100 px-2 py-1 rounded">✅ {doneCount} done</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="mb-4 px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {showForm ? "− Cancel" : "+ New Task"}
        </button>

        {showForm && (
          <TaskForm
            projectId={project.id}
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
          />
        )}

        {loading && <p className="text-gray-400 text-sm">Loading tasks...</p>}
        {error && <p className="text-red-500 text-sm">Error: {error}</p>}

        {!loading && !error && tasks.length === 0 && (
          <p className="text-gray-400 text-sm">No tasks yet. Create one above!</p>
        )}

        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
