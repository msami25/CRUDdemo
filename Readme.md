# Task Manager CRUD Application

## Overview

This project is a full-stack Task Manager application built using ASP.NET Core Web API, Entity Framework Core, SQLite, React, and Vite. The application allows users to create, view, edit, and delete tasks through a web interface.

---

## Technologies Used

### Backend
- ASP.NET Core Web API (.NET 8)
- Entity Framework Core
- SQLite
- Swagger

### Frontend
- React
- Vite
- Axios

### Version Control
- Git
- GitHub

---

## Features

### Backend
- Get all tasks
- Get task by ID
- Create task
- Update task
- Delete task
- SQLite database persistence
- Entity Framework Core integration
- Swagger API documentation

### Frontend
- Display task list
- View task details
- Create tasks
- Edit tasks
- Delete tasks
- API integration using Axios

---

## AI Tools Used

- ChatGPT

### Example Prompts Used

**Backend**
- Create an ASP.NET Core Web API with Entity Framework Core and SQLite.
- Generate a CRUD controller for a Task Manager application.
- Configure SQLite and Entity Framework Core migrations.

**Frontend**
- Create a React frontend that consumes an ASP.NET Core API using Axios.
- Implement create, edit, delete, and detail view functionality.
- Improve component structure and state management.

**Debugging**
- Diagnose Swagger configuration issues.
- Fix SQLite migration and database errors.
- Resolve React component and state management issues.

---

## Project Structure

```text
FullStackCrudDemo
│
├── backend
│   └── TaskApi
│       ├── Controllers
│       ├── Data
│       ├── Models
│       ├── Migrations
│       ├── Program.cs
│       └── .gitignore
│
├── frontend
│   └── TaskUI
│       ├── src
│       │   ├── components
│       │   ├── services
│       │   └── App.jsx
│       ├── package.json
│       └── .gitignore
│
└── Readme.md
```

---

## API Endpoints

| Method | Endpoint | Description |
|----------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/{id} | Get task by id |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/{id} | Update task |
| DELETE | /api/tasks/{id} | Delete task |

---

## Running the Backend

Navigate to the API project:

```bash
cd backend/TaskApi
```

Restore packages:

```bash
dotnet restore
```

Run the application:

```bash
dotnet run
```

Open Swagger:

```text
https://localhost:7028/swagger
```

---

## Running the Frontend

Navigate to the frontend project:

```bash
cd frontend/TaskUI
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## GitHub Repository

Repository:

https://github.com/msami25/CRUDdemo

---

## Loom Videos

### Technical Walkthrough

```text
https://www.loom.com/share/0e03bbc1b3da45b9a936050a20ed1f6d
```

### Non-Technical Demo

```text
https://www.loom.com/share/abc4b0dc225149bca5d4e432223b2dd6
```

---

## Reviewer Notes

Developed a full-stack Task Manager application using ASP.NET Core Web API, Entity Framework Core, SQLite, React, and Vite. The application supports complete CRUD operations with data persistence, API integration, task detail viewing, editing, and deletion. AI tools were used to assist with code generation, troubleshooting, and project setup, while all functionality was tested and manually validated.
