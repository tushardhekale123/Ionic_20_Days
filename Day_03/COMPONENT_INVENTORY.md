# Component Inventory – Day 3

## Project: My Ionic Task Manager

### 1. HomePage Component
**Location:** `src/app/home/`

Files:
- `home.page.ts` – Handles task management logic.
- `home.page.html` – Displays the dynamic task dashboard.
- `home.page.scss` – Handles dashboard styling.
- `home.page.spec.ts` – Contains HomePage unit tests.

Features:
- Display all tasks.
- Add new tasks.
- Complete pending tasks.
- Delete tasks.
- Display task statistics.
- Automatically load tasks when the page opens.

### 2. Task Model
**Location:** `src/app/models/task.model.ts`

Defines the Task interface:
- id
- title
- description
- completed

### 3. Task Service
**Location:** `src/app/services/task.ts`

Methods:
- `getTasks()`
- `addTask()`
- `getCompletedTasks()`
- `getPendingTasks()`
- `deleteTask()`
- `completeTask()`

### 4. Testing
**Test Files:**
- `home.page.spec.ts`
- `task.spec.ts`
- `app.component.spec.ts`

**Test Results:** 12/12 tests passed.

### 5. Technologies
- Ionic
- Angular
- TypeScript
- HTML
- SCSS
- RxJS
- Unit Testing