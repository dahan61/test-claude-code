import { useState } from "react";
import type { Project } from "@taskflow/types";

interface SidebarProps {
  projects: Project[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
  onCreate: (name: string, description?: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onDashboard: () => void;
}

export function Sidebar({
  projects,
  selectedId,
  onSelect,
  onCreate,
  onDelete,
  onDashboard,
}: SidebarProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      await onCreate(name.trim(), description.trim() || undefined);
      setName("");
      setDescription("");
      setShowForm(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-indigo-600">TaskFlow</h1>
      </div>

      <button
        onClick={onDashboard}
        className="mx-3 mt-3 px-3 py-2 text-left rounded-lg text-sm font-medium text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
      >
        📊 Dashboard
      </button>

      <div className="px-3 py-3">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Projects
          </h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="text-indigo-500 hover:text-indigo-700 text-lg leading-none"
            title="Add project"
          >
            +
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="mb-3 space-y-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Project name"
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
              autoFocus
            />
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description (optional)"
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={submitting || !name.trim()}
                className="px-3 py-1 text-xs bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
              >
                {submitting ? "Creating..." : "Create"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-3 py-1 text-xs text-gray-500 hover:text-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <ul className="space-y-1">
          {projects.map((p) => (
            <li
              key={p.id}
              className={`group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors ${
                selectedId === p.id
                  ? "bg-indigo-50 text-indigo-700 font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => onSelect(p.id)}
            >
              <span className="truncate">{p.name}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Delete "${p.name}"?`)) onDelete(p.id);
                }}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 ml-2 text-xs"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
