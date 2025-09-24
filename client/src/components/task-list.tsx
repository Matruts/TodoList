import { Task } from "@shared/schema";
import TaskItem from "./task-item";
import { Skeleton } from "@/components/ui/skeleton";

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  onEditTask: (task: Task) => void;
  onDeleteTask: (task: Task) => void;
}

export default function TaskList({ tasks, isLoading, onEditTask, onDeleteTask }: TaskListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4 mb-8" data-testid="task-list-loading">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-start space-x-4">
              <Skeleton className="w-5 h-5 rounded" />
              <div className="flex-1">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-full mb-3" />
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
              <div className="flex space-x-2">
                <Skeleton className="w-8 h-8 rounded" />
                <Skeleton className="w-8 h-8 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12" data-testid="empty-state">
        <div className="text-6xl text-muted-foreground mb-4">
          <i className="fas fa-tasks"></i>
        </div>
        <h3 className="text-xl font-medium text-foreground mb-2">No tasks found</h3>
        <p className="text-muted-foreground mb-6">Get started by creating your first task above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4" data-testid="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEdit={() => onEditTask(task)}
          onDelete={() => onDeleteTask(task)}
        />
      ))}
    </div>
  );
}
