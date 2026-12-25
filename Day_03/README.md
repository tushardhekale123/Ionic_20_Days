# 🚀 Ionic 20 Days Challenge – Day 3

## 📱 Project Name: My Ionic Task Manager

Day 3 of the Ionic 20 Days Challenge focuses on implementing dynamic Task Management functionality using Angular Services, TypeScript and Ionic components.

This project is continued from Day 2. The existing dashboard design is maintained, and new task management features are added.

---

## 🎯 Day 3 Objectives

- Understand Angular Services.
- Understand TypeScript Interfaces.
- Learn dependency injection.
- Display dynamic data using `*ngFor`.
- Implement Add, Delete and Complete Task functionality.
- Use RxJS Observable.
- Calculate task statistics.
- Perform unit testing.

---

## ✨ Features

1. Display all tasks dynamically.
2. Add new tasks.
3. Mark pending tasks as completed.
4. Delete tasks.
5. Display total tasks count.
6. Display completed tasks count.
7. Display pending tasks count.
8. Automatically load tasks when the dashboard opens.
9. Dynamic task status badges.
10. Task management using Angular Service.

---

## 🛠️ Technologies Used

- Ionic Framework
- Angular
- TypeScript
- HTML5
- SCSS
- RxJS
- Jasmine / Vitest Testing

---

## 📂 Project Structure

```text
MyIonicDay3App/
│
├── src/
│   └── app/
│       │
│       ├── home/
│       │   ├── home.page.ts
│       │   ├── home.page.html
│       │   ├── home.page.scss
│       │   └── home.page.spec.ts
│       │
│       ├── models/
│       │   └── task.model.ts
│       │
│       ├── services/
│       │   ├── task.ts
│       │   └── task.spec.ts
│       │
│       ├── app.component.ts
│       └── app.component.spec.ts
│
├── README.md
├── COMPONENT_INVENTORY.md
├── package.json
└── angular.json
```

---

## 📚 Concepts Learned

### 1. Angular Interface

Created a Task Model to define the structure of task data.

File: `task.model.ts`

Properties:
- id: number
- title: string
- description: string
- completed: boolean

### 2. Angular Service

Created TaskService to manage all task-related operations.

File: `task.ts`

Methods:

| Method | Description |
|---|---|
| getTasks() | Returns all tasks |
| addTask() | Adds a new task |
| getCompletedTasks() | Returns completed tasks |
| getPendingTasks() | Returns pending tasks |
| deleteTask() | Deletes a task |
| completeTask() | Marks a task completed |

### 3. Dependency Injection

Injected TaskService into HomePage to access task management methods.

### 4. Observable

Used RxJS `Observable` and `of()` to return task data.

### 5. Dynamic Data Binding

Used Angular interpolation and `*ngFor` to display tasks dynamically.

### 6. Unit Testing

Created test cases for HomePage and TaskService.

---

## 🧪 Testing Results

Command:

```bash
npm test
```

Test Results:

| Test File | Passed Tests |
|---|---:|
| task.spec.ts | 6 |
| home.page.spec.ts | 5 |
| app.component.spec.ts | 1 |
| **Total** | **12/12** |

Status: ✅ All 12 tests passed.

---

## ▶️ How to Run the Project

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Ionic Server

```bash
ionic serve
```

### Step 3: Run Unit Tests

```bash
npm test
```

---

## ⚠️ Important Note

Currently, tasks are stored in an in-memory array inside TaskService.

This means tasks are not permanently stored in a database or local storage. Refreshing the application resets the task data to its initial values.

---

## 📅 Challenge Progress

| Day | Work | Status |
|---|---|---|
| Day 1 | Ionic Project Setup | Completed |
| Day 2 | Dashboard UI Design | Completed |
| Day 3 | Task Management using Angular Services | Completed |

---

## 👨‍💻 Developer

**Name:** Tushar Jitendra Dhekale

**Challenge:** Ionic 20 Days Challenge

**Day:** 03

---

⭐ Learning Ionic and Angular step by step through practical projects.

## 🌐 Live Demo

 https://comfy-mochi-1244e6.netlify.app