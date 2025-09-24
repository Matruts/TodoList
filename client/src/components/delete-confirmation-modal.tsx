import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Task } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface DeleteConfirmationModalProps {
  task: Task;
  onClose: () => void;
}

export default function DeleteConfirmationModal({ task, onClose }: DeleteConfirmationModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const deleteTaskMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/tasks/${task.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      onClose();
      toast({
        title: "Task deleted successfully!",
        description: "The task has been removed from your list.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to delete task",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDelete = () => {
    deleteTaskMutation.mutate();
  };

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-sm animate-bounce-in" data-testid="delete-confirmation-modal">
        <DialogHeader className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-destructive/10 text-destructive rounded-full flex items-center justify-center">
            <i className="fas fa-trash"></i>
          </div>
          <div>
            <DialogTitle data-testid="delete-modal-title">Delete Task</DialogTitle>
            <p className="text-sm text-muted-foreground">This action cannot be undone.</p>
          </div>
        </DialogHeader>

        <p className="text-foreground mb-6" data-testid="delete-confirmation-text">
          Are you sure you want to delete "
          <span className="font-medium" data-testid="delete-task-title">
            {task.title}
          </span>
          "?
        </p>

        <div className="flex items-center space-x-3">
          <Button
            type="button"
            variant="secondary"
            className="flex-1"
            onClick={onClose}
            data-testid="button-cancel-delete"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            className="flex-1"
            onClick={handleDelete}
            disabled={deleteTaskMutation.isPending}
            data-testid="button-confirm-delete"
          >
            {deleteTaskMutation.isPending ? (
              <>
                <i className="fas fa-spinner animate-spin mr-2"></i>
                Deleting...
              </>
            ) : (
              <>
                <i className="fas fa-trash mr-2"></i>
                Delete
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
