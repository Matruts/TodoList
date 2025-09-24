import { Task, InsertTask, UpdateTask } from "@shared/schema";

// This file demonstrates the mock API pattern that would be used
// if we weren't using a real backend. Since we have a real Express server,
// this is just for reference.

export class MockApiService {
  private tasks: Task[] = [];
  private nextId = 1;

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private shouldSimulateError(): boolean {
    return Math.random() < 0.1; // 10% chance of error
  }

  async getTasks(): Promise<Task[]> {
    await this.delay(300 + Math.random() * 700);
    
    if (this.shouldSimulateError()) {
      throw new Error("Failed to fetch tasks");
    }
    
    return [...this.tasks].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createTask(taskData: InsertTask): Promise<Task> {
    await this.delay(500 + Math.random() * 1000);
    
    if (this.shouldSimulateError()) {
      throw new Error("Failed to create task");
    }

    const task: Task = {
      id: String(this.nextId++),
      ...taskData,
      description: taskData.description || null,
      priority: taskData.priority || "medium",
      completed: taskData.completed ?? false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.tasks.push(task);
    return task;
  }

  async updateTask(id: string, updates: UpdateTask): Promise<Task> {
    await this.delay(400 + Math.random() * 800);
    
    if (this.shouldSimulateError()) {
      throw new Error("Failed to update task");
    }

    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      throw new Error("Task not found");
    }

    const existingTask = this.tasks[taskIndex];
    const updatedTask: Task = {
      ...existingTask,
      title: updates.title ?? existingTask.title,
      description: updates.description !== undefined ? updates.description : existingTask.description,
      priority: updates.priority ?? existingTask.priority,
      completed: updates.completed ?? existingTask.completed,
      updatedAt: new Date(),
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  async deleteTask(id: string): Promise<void> {
    await this.delay(300 + Math.random() * 600);
    
    if (this.shouldSimulateError()) {
      throw new Error("Failed to delete task");
    }

    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      throw new Error("Task not found");
    }

    this.tasks.splice(taskIndex, 1);
  }
}

export const mockApi = new MockApiService();
