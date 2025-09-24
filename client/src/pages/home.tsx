import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import TaskForm from "@/components/task-form";
import TaskList from "@/components/task-list";
import TaskFilters from "@/components/task-filters";
import EditTaskModal from "@/components/edit-task-modal";
import DeleteConfirmationModal from "@/components/delete-confirmation-modal";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const filteredTasks = tasks.filter((task: Task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    
    if (filter === "pending") return matchesSearch && !task.completed;
    if (filter === "completed") return matchesSearch && task.completed;
    return matchesSearch;
  });

  const completedCount = tasks.filter((task: Task) => task.completed).length;
  const totalCount = tasks.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="page-title">
                My Tasks
              </h1>
              <p className="text-muted-foreground mt-1" data-testid="task-stats">
                <span data-testid="completed-count">{completedCount}</span> of{" "}
                <span data-testid="total-count">{totalCount}</span> tasks completed
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {/* Progress Ring */}
              <div className="relative w-16 h-16" data-testid="progress-ring">
                <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                  <circle 
                    cx="32" 
                    cy="32" 
                    r="28" 
                    fill="none" 
                    stroke="hsl(var(--muted))" 
                    strokeWidth="4"
                  />
                  <circle 
                    cx="32" 
                    cy="32" 
                    r="28" 
                    fill="none" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth="4" 
                    strokeDasharray="175.93" 
                    strokeDashoffset={175.93 - (175.93 * progressPercentage) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary" data-testid="progress-percentage">
                    {progressPercentage}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <TaskForm />
        
        <TaskFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filter={filter}
          onFilterChange={setFilter}
        />

        <TaskList
          tasks={filteredTasks}
          isLoading={isLoading}
          onEditTask={setEditingTask}
          onDeleteTask={setDeletingTask}
        />
      </main>

      {/* Modals */}
      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
        />
      )}

      {deletingTask && (
        <DeleteConfirmationModal
          task={deletingTask}
          onClose={() => setDeletingTask(null)}
        />
      )}
    </div>
  );
}
