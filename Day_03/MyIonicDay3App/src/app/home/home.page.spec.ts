import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomePage } from './home.page';
import { TaskService } from '../services/task';

describe('HomePage', () => {

  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      declarations: [HomePage],

      imports: [
        CommonModule
      ],

      providers: [
        TaskService
      ],

      schemas: [
        CUSTOM_ELEMENTS_SCHEMA
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;

    component.loadTasks();

    fixture.detectChanges();

  });

  // Test 1: Component Creation
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Test 2: Load 4 Tasks
  it('should load 4 tasks', () => {
    expect(component.tasks.length).toBe(4);
  });

  // Test 3: Total Tasks
  it('should calculate total tasks', () => {
    expect(component.totalTasks).toBe(4);
  });

  // Test 4: Completed Tasks
  it('should calculate completed tasks', () => {
    expect(component.completedTasks).toBe(2);
  });

  // Test 5: Pending Tasks
  it('should calculate pending tasks', () => {
    expect(component.pendingTasks).toBe(2);
  });

});