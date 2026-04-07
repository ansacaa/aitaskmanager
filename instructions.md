You are a senior software engineer. Your task is to create the **initial skeleton of a minimal but functional AI agent system**.

The goal is **NOT to build a complete product**, but to implement a **simple working prototype** that can be extended later.

The system must follow the architecture described below and avoid unnecessary complexity.

---

# SYSTEM OVERVIEW

We are building a **personal productivity planning agent**.

The agent should:

* Receive a project objective in natural language
* Ask for missing information
* Generate a list of tasks using an LLM
* Store the project and tasks in a database
* Allow retrieving pending tasks later

This first version should be **very simple and minimal**.

No complex rules, no advanced validation, no authentication.

---

# TECH STACK

Frontend:

* Next.js
* TypeScript
* Simple UI (no design framework required)

Backend:

* Node.js
* Express.js
* TypeScript

Database:

* Postrgresql

LLM:

* OpenAI API

---

# ARCHITECTURE

Frontend (Next.js)
↓ REST API
Backend (Express)
↓
Agent Logic Layer
↓
OpenAI API
↓
Postgresql Database

Important principle:
The LLM is **NOT the source of truth**.
The database stores the actual project and task state.

---

# BACKEND REQUIREMENTS

Create an Express server written in TypeScript with the following structure:

backend/
src/
server.ts
routes/
projects.ts
agent.ts
services/
openai.ts
agentService.ts
db/
database.ts
models/
Project.ts
Task.ts

Use **better structured modules**, but keep everything minimal.

---

# DATABASE

Use Postgresql

Tables:

projects

* id
* objective
* weekly_hours
* deadline
* status
* created_at

tasks

* id
* project_id
* name
* estimated_hours
* dependencies
* status

Status values can be simple strings.

---

# API ENDPOINTS

POST /projects

Creates a project.

Input:
{
"objective": "Build a personal productivity agent"
}

Response:
project object

---

POST /projects/:id/plan

Generates a task plan using the LLM.

Steps:

1. Fetch project from DB
2. Call OpenAI
3. Generate tasks
4. Save tasks in DB
5. Return tasks

---

GET /projects/:id/tasks

Returns tasks for a project.

---

# LLM SERVICE

Create a service that calls OpenAI.

Prompt should instruct the model to return **STRICT JSON**:

{
"tasks": [
{
"name": "...",
"estimated_hours": 3,
"dependencies": []
}
]
}

Do NOT allow free text responses.

If parsing fails, retry once.

---

# AGENT SERVICE

This service should:

* receive project objective
* call the LLM
* transform response into Task objects
* store tasks in database

Keep logic simple.

---

# FRONTEND REQUIREMENTS

Create a minimal Next.js UI with:

Page 1: Create Project

Form:

* objective (text input)

Button:
Create Project

---

Page 2: Project Tasks

Displays:

* project objective
* button "Generate Plan"
* list of tasks

---

# FRONTEND API CLIENT

Create a small API client to call the backend endpoints.

---

# SIMPLICITY RULES

DO NOT add:

* authentication
* advanced error handling
* queues
* background workers
* complex validation
* caching
* testing frameworks
* containerization

This is only a **minimal prototype skeleton**.

---

# FINAL RESULT

The system should allow:

1. Start backend server
2. Start Next.js frontend
3. Create project
4. Click "Generate Plan"
5. LLM generates tasks
6. Tasks stored in SQLite
7. Tasks displayed in UI

If possible, include instructions in a README explaining how to run the project.

Focus on clarity, simplicity, and maintainable structure.
