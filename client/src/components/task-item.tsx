import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

interface TaskItemProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
}

export default function TaskItem({ task, onEdit, onDelete }: TaskItemProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateTaskMutation = useMutation({
    mutationFn: async (completed: boolean) => {
      const response = await apiRequest("PUT", `/api/tasks/${task.id}`, { completed });
      return response.json();
    },
    onMutate: () => {
      setIsUpdating(true);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: task.completed ? "Task marked as pending" : "Task completed!",
        description: task.completed 
          ? "Task has been marked as pending." 
          : "Great job on finishing your task.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to update task",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      setIsUpdating(false);
    },
  });

  const handleToggleComplete = () => {
    updateTaskMutation.mutate(!task.completed);
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return "fas fa-exclamation-triangle";
      case "medium":
        return "fas fa-minus";
      case "low":
        return "fas fa-arrow-down";
      default:
        return "fas fa-minus";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive/10 text-destructive";
      case "medium":
        return "bg-warning/10 text-warning";
      case "low":
        return "bg-success/10 text-success";
      default:
        return "bg-warning/10 text-warning";
    }
  };

  return (
    <Card 
      className={`task-item ${task.completed ? "completed-task" : ""}`}
      data-testid={`task-item-${task.id}`}
    >
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* Checkbox */}
          <div className="flex-shrink-0 pt-1">
            {isUpdating ? (
              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            ) : (
              <input
                type="checkbox"
                checked={task.completed}
                onChange={handleToggleComplete}
                className="checkbox-custom"
                data-testid={`checkbox-${task.id}`}
              />
            )}
          </div>

          {/* Task Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3 mb-2">
              <h3 
                className={`text-lg font-medium text-foreground task-title ${
                  task.completed ? "line-through" : ""
                }`}
                data-testid={`task-title-${task.id}`}
              >
                {task.title}
              </h3>
              <span 
                className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getPriorityColor(task.priority)}`}
                data-testid={`priority-badge-${task.id}`}
              >
                <i className={`${getPriorityIcon(task.priority)} mr-1`}></i>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
              {task.completed && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-success text-white">
                  <i className="fas fa-check mr-1"></i>
                  Completed
                </span>
              )}
              {isUpdating && (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary">
                  <i className="fas fa-spinner mr-1 animate-spin"></i>
                  Updating...
                </span>
              )}
            </div>

            {task.description && (
              <p 
                className="text-muted-foreground mb-3"
                data-testid={`task-description-${task.id}`}
              >
                {task.description}
              </p>
            )}

            <div className="flex items-center text-sm text-muted-foreground space-x-4">
              <span data-testid={`created-date-${task.id}`}>
                <i className="fas fa-calendar-alt mr-1"></i>
                Created {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}
              </span>
              {task.completed && task.updatedAt !== task.createdAt && (
                <span data-testid={`completed-date-${task.id}`}>
                  <i className="fas fa-check-circle mr-1"></i>
                  Completed {formatDistanceToNow(new Date(task.updatedAt), { addSuffix: true })}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex-shrink-0 flex items-center space-x-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={onEdit}
              disabled={isUpdating}
              data-testid={`button-edit-${task.id}`}
            >
              <i className="fas fa-edit text-sm"></i>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onDelete}
              disabled={isUpdating}
              className="bg-destructive/10 hover:bg-destructive/20 text-destructive border-destructive/20"
              data-testid={`button-delete-${task.id}`}
            >
              <i className="fas fa-trash text-sm"></i>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
