import { useState, useEffect } from "react";
import type { ProjectDashboard } from "@taskflow/types";
import { api } from "../lib/api";

export function Dashboard() {
  const [data, setData] = useState<ProjectDashboard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getDashboard()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-6 text-gray-400">Loading dashboard...</p>;

  return (
    <div className="flex-1 p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((p) => (
          <div key={p.projectId} className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-800 mb-3">{p.projectName}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Todo</span>
                <span className="font-medium">{p.tasksByStatus.todo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">In Progress</span>
                <span className="font-medium">{p.tasksByStatus["in-progress"]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Done</span>
                <span className="font-medium">{p.tasksByStatus.done}</span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span>
                  {p.tasksByStatus.todo +
                    p.tasksByStatus["in-progress"] +
                    p.tasksByStatus.done}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {data.length === 0 && (
        <p className="text-gray-400">No projects yet. Create one from the sidebar.</p>
      )}
    </div>
  );
}
