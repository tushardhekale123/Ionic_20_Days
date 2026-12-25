import { Component } from '@angular/core';
import { TaskService } from '../services/task';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
  this.loadTasks();
}

  // Load All Tasks
  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data: Task[]) => {
        this.tasks = data;
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
      }
    });
  }

  // Total Tasks
  get totalTasks(): number {
    return this.tasks.length;
  }

  // Completed Tasks
  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  // Pending Tasks
  get pendingTasks(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  // Add New Task
  addTask(): void {
    const title = prompt('Enter task title:');

    if (title && title.trim()) {

      const newTask: Task = {
        id: Date.now(),
        title: title.trim(),
        description: 'New task added',
        completed: false
      };

      this.taskService.addTask(newTask);
      this.loadTasks();
    }
  }

  // Complete Task
  completeTask(id: number): void {
    this.taskService.completeTask(id);
    this.loadTasks();
  }

  // Delete Task
  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
    this.loadTasks();
  }

}