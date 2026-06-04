import type { Task, UpdateTaskInput } from "@taskflow/types";

const priorityColors: Record<string, string> = {
  low: "bg-blue-100 text-blue-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

const statusColors: Record<string, string> = {
  todo: "bg-gray-200 text-gray-700",
  "in-progress": "bg-indigo-100 text-indigo-700",
  done: "bg-green-100 text-green-700",
};

interface TaskCardProps {
  task: Task;
  onUpdate: (id: number, input: UpdateTaskInput) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const cycleStatus = async () => {
    const next: Record<string, UpdateTaskInput["status"]> = {
      todo: "in-progress",
      "in-progress": "done",
      done: "todo",
    };
    await onUpdate(task.id, { status: next[task.status] });
  };

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const isOverdue = task.dueDate && task.status !== "done" && new Date(task.dueDate) < new Date();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-semibold text-gray-900 truncate">{task.title}</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColors[task.priority]}`}>
              {task.priority}
            </span>
          </div>
          {task.description && (
            <p className="text-xs text-gray-500 line-clamp-2 mt-1">{task.description}</p>
          )}
        </div>
        <button
          onClick={() => onDelete(task.id)}
          className="text-gray-400 hover:text-red-500 ml-2 text-lg leading-none"
          title="Delete task"
        >
          ×
        </button>
      </div>

      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-2">
          <button
            onClick={cycleStatus}
            className={`text-xs px-2 py-1 rounded-full font-medium cursor-pointer ${statusColors[task.status]}`}
          >
            {task.status}
          </button>
          {task.assignee && (
            <span className="text-xs text-gray-400">👤 {task.assignee}</span>
          )}
        </div>
        {formattedDate && (
          <span className={`text-xs ${isOverdue ? "text-red-500 font-medium" : "text-gray-400"}`}>
            {isOverdue ? "⚠ " : ""}
            {formattedDate}
          </span>
        )}
      </div>
    </div>
  );
}
