# Task Tracker

This repository now contains a small local-only full-stack task tracker built with the default teaching stack from `AGENTS.md`:

| Layer | Choice |
| --- | --- |
| Frontend | React + Vite + TypeScript |
| Backend | Express + TypeScript |
| Database | SQLite in `data/tasks.db` |
| Package management | npm workspaces |

## Features

- create tasks,
- list tasks,
- mark tasks as done,
- delete tasks,
- persist everything locally in SQLite.

## Project layout

```text
apps/
  api/        Express API and SQLite access
  web/        React frontend
packages/
  shared/     Shared TypeScript task type
data/         Local SQLite database file
```

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the API in one terminal:

   ```bash
   npm run dev:api
   ```

3. Start the frontend in another terminal:

   ```bash
   npm run dev:web
   ```

4. Open `http://localhost:5173`.

The API runs on `http://localhost:3001`, and the frontend talks to it directly.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev:api` | Start the API with file watching |
| `npm run dev:web` | Start the Vite frontend |
| `npm run build` | Type-check and build the API and frontend |

## API summary

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Health check |
| `GET` | `/api/tasks` | List tasks |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/:taskId` | Mark a task done or not done |
| `DELETE` | `/api/tasks/:taskId` | Delete a task |

## Notes

- The database file is created automatically the first time the API starts.
- If you want the frontend to call a different API URL, set `VITE_API_URL` before running `npm run dev:web`.
