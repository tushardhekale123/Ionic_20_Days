import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks: Task[] = [
    {
      id: 1,
      title: 'Learn HTML',
      description: 'Complete HTML basics',
      completed: true
    },
    {
      id: 2,
      title: 'Learn CSS',
      description: 'Practice CSS styling',
      completed: true
    },
    {
      id: 3,
      title: 'Learn Angular',
      description: 'Understand Angular and Ionic',
      completed: false
    },
    {
      id: 4,
      title: 'Learn TypeScript',
      description: 'Practice TypeScript concepts',
      completed: false
    }
  ];

  // Get All Tasks
  getTasks(): Observable<Task[]> {
    return of(this.tasks);
  }

  // Add New Task
  addTask(task: Task): void {
    this.tasks.push(task);
  }

  // Get Completed Tasks
  getCompletedTasks(): Task[] {
    return this.tasks.filter(task => task.completed);
  }

  // Get Pending Tasks
  getPendingTasks(): Task[] {
    return this.tasks.filter(task => !task.completed);
  }

  // Delete Task
  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  // Complete Task
  completeTask(id: number): void {
    const task = this.tasks.find(task => task.id === id);

    if (task) {
      task.completed = true;
    }
  }

}