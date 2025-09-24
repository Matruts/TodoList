import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface TaskFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filter: "all" | "pending" | "completed";
  onFilterChange: (filter: "all" | "pending" | "completed") => void;
}

export default function TaskFilters({
  searchQuery,
  onSearchChange,
  filter,
  onFilterChange,
}: TaskFiltersProps) {
  return (
    <Card className="mb-8" data-testid="task-filters">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"></i>
              <Input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-muted-foreground">Filter:</span>
            <Button
              variant={filter === "all" ? "default" : "secondary"}
              size="sm"
              onClick={() => onFilterChange("all")}
              data-testid="filter-all"
            >
              All
            </Button>
            <Button
              variant={filter === "pending" ? "default" : "secondary"}
              size="sm"
              onClick={() => onFilterChange("pending")}
              data-testid="filter-pending"
            >
              Pending
            </Button>
            <Button
              variant={filter === "completed" ? "default" : "secondary"}
              size="sm"
              onClick={() => onFilterChange("completed")}
              data-testid="filter-completed"
            >
              Completed
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
