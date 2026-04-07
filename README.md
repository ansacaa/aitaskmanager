# AI Task Manager

A minimal full-stack AI agent that takes a project objective and generates a structured task plan using OpenAI.

## Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | Next.js 14 · TypeScript · App Router |
| Backend  | Express.js · TypeScript           |
| Database | PostgreSQL                        |
| AI       | OpenAI API (GPT-4o-mini)          |

---

## Prerequisites

- Node.js 18+
- A running **PostgreSQL** instance
- An **OpenAI API key**

---

## Setup

### 1. Clone and enter the repo

```bash
git clone <your-repo-url>
cd aitaskmanager
```

### 2. Configure the backend

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
DATABASE_URL=postgresql://<user>:<password>@localhost:5432/aitaskmanager
OPENAI_API_KEY=sk-...
PORT=3001
```

> **Note:** Create the database first if it doesn't exist:
> ```sql
> CREATE DATABASE aitaskmanager;
> ```
> The tables (`projects`, `tasks`) are created automatically on first run.

### 3. Install backend dependencies

```bash
# from /backend
npm install
```

### 4. Install frontend dependencies

```bash
cd ../frontend
npm install
```

The frontend `.env.local` is already configured to point at `http://localhost:3001`.

---

## Running

Open **two terminals**:

**Terminal 1 — Backend**
```bash
cd backend
npm run dev
# → Server running on http://localhost:3001
# → Database initialized
```

**Terminal 2 — Frontend**
```bash
cd frontend
npm run dev
# → Ready on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Usage Flow

1. **Create a project** — Enter a project objective and click *Create Project*.
2. **Generate a plan** — On the project page click *Generate Plan*. The AI generates 4–10 tasks with estimated hours and dependencies.
3. **View tasks** — Tasks are stored in PostgreSQL and displayed immediately.

---

## API Reference

| Method | Endpoint                  | Description                        |
|--------|---------------------------|------------------------------------|
| POST   | `/projects`               | Create a new project               |
| GET    | `/projects/:id`           | Get a single project               |
| POST   | `/projects/:id/plan`      | Generate task plan via LLM         |
| GET    | `/projects/:id/tasks`     | Get all tasks for a project        |

---

## Project Structure

```
aitaskmanager/
├── backend/
│   ├── src/
│   │   ├── server.ts            # Express entry point
│   │   ├── db/database.ts       # PG pool + schema init
│   │   ├── models/              # TypeScript interfaces
│   │   ├── routes/
│   │   │   ├── projects.ts      # CRUD routes
│   │   │   └── agent.ts         # Plan generation route
│   │   └── services/
│   │       ├── openai.ts        # LLM call (strict JSON)
│   │       └── agentService.ts  # Orchestration logic
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── app/
    │   ├── layout.tsx
    │   ├── globals.css
    │   ├── page.tsx             # Create Project form
    │   └── projects/[id]/
    │       └── page.tsx         # Project + Tasks view
    ├── lib/
    │   └── apiClient.ts         # Typed fetch wrapper
    └── .env.local
```
