import { useState, useCallback } from "react";
import { useProjects } from "./hooks/useProjects";
import { Sidebar } from "./components/Sidebar";
import { TaskPanel } from "./components/TaskPanel";
import { Dashboard } from "./components/Dashboard";

export default function App() {
  const { projects, loading: projectsLoading, createProject, deleteProject, refresh } = useProjects();
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);

  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? null;

  const handleSelect = useCallback((id: number | null) => {
    setSelectedProjectId(id);
    setShowDashboard(false);
  }, []);

  const handleDashboard = useCallback(() => {
    setSelectedProjectId(null);
    setShowDashboard(true);
  }, []);

  const handleTaskUpdated = useCallback(() => {
    refresh();
  }, [refresh]);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        projects={projects}
        selectedId={selectedProjectId}
        onSelect={handleSelect}
        onCreate={createProject}
        onDelete={deleteProject}
        onDashboard={handleDashboard}
      />
      <main className="flex-1 flex flex-col min-w-0">
        {showDashboard ? (
          <Dashboard />
        ) : selectedProject ? (
          <TaskPanel project={selectedProject} onTaskUpdated={handleTaskUpdated} />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-300 mb-2">TaskFlow</h2>
              <p className="text-gray-400">
                {projectsLoading
                  ? "Loading..."
                  : projects.length === 0
                  ? "Create a project to get started"
                  : "Select a project or view the dashboard"}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
