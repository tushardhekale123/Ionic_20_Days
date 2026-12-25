import { TestBed } from '@angular/core/testing';
import { TaskService } from './task';

describe('TaskService', () => {

  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  // Check Service Creation
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Check Total Tasks
  it('should return 4 tasks', () => {
    service.getTasks().subscribe(tasks => {
      expect(tasks.length).toBe(4);
    });
  });

  // Check Completed Tasks
  it('should return 2 completed tasks', () => {
    expect(service.getCompletedTasks().length).toBe(2);
  });

  // Check Pending Tasks
  it('should return 2 pending tasks', () => {
    expect(service.getPendingTasks().length).toBe(2);
  });

  // Check Complete Task
  it('should complete a task', () => {
    service.completeTask(3);

    expect(service.getCompletedTasks().length).toBe(3);
  });

  // Check Delete Task
  it('should delete a task', () => {
    service.deleteTask(1);

    service.getTasks().subscribe(tasks => {
      expect(tasks.length).toBe(3);
    });
  });

});