# Hackathon Harness

This repository is a **safe starting point for students to build a small full-stack app with GitHub Copilot**. It is intentionally light on code and heavy on guidance so each student can clone it, open it in their editor, and start building with a consistent set of constraints.

The goal is not to generate a perfect production system. The goal is to help students:

- build something real end-to-end,
- stay inside a **simple local-only architecture**,
- avoid Copilot drift into overengineered or cloud-heavy solutions,
- learn how to prompt, review, and iterate safely.

## Golden path

Unless a teacher explicitly says otherwise, this repo should evolve toward this default stack:

| Layer | Default choice | Why |
| --- | --- | --- |
| Frontend | React + Vite + TypeScript | Fast setup, common patterns, easy local dev |
| Backend | Node.js + Express + TypeScript | Familiar, small surface area |
| Database | SQLite | Zero external setup, fully local |
| Package management | npm workspaces | Simple and built in |

This gives students one runtime, one language, and one database that works offline and locally.

## What students should build

Good projects for this harness:

- a task tracker,
- a notes app,
- a small booking system,
- a recipe manager,
- a habit tracker,
- a simple classroom tool.

Projects should stay small enough to build in a short session and clear enough that Copilot can help without inventing unnecessary abstractions.

## Core rules

1. **Everything runs locally.** No cloud deployment, no remote database, no external infrastructure unless explicitly requested.
2. **Prefer the simplest thing that works.** One frontend, one backend, one SQLite database.
3. **Build in thin vertical slices.** Start with one screen, one API route, one table, one working feature.
4. **Keep dependencies minimal.** Do not add large frameworks or services without a clear reason.
5. **Make progress visible.** Every step should leave the app in a runnable state.
6. **Do not claim success without checking.** If Copilot changes code, it should run the relevant test, build, lint, or local smoke check before saying the task is done.

## Suggested repository shape

As Copilot scaffolds the app, prefer this layout:

```text
apps/
  web/
  api/
packages/
  shared/
data/
```

Typical local ports:

- frontend: `http://localhost:5173`
- backend: `http://localhost:3001`

## Recommended student workflow

1. Clone the repository.
2. Open it in VS Code with GitHub Copilot enabled.
3. Read `AGENTS.md` before starting.
4. Ask Copilot to scaffold the repo using the golden path.
5. Build one feature at a time.
6. Run the app after each meaningful change.
7. Keep prompts concrete and small.

## Good prompts

Use prompts like these:

- `Set up this repo as an npm workspace with a React + Vite frontend in apps/web and an Express + TypeScript API in apps/api.`
- `Add a SQLite database for the API and create a simple tasks table.`
- `Build a minimal task list feature end to end: create task, list tasks, mark task as done.`
- `Keep everything local-only and do not introduce Docker, auth, cloud services, or background jobs.`
- `Before adding new libraries, explain why they are needed and prefer the smallest option.`
- `Before you say the task is complete, run the relevant checks and tell me plainly if something still fails.`

## Prompts to avoid

These often cause drift:

- `Build a production-grade SaaS platform`
- `Use the best architecture you can think of`
- `Add enterprise auth, caching, queues, and observability`
- `Make it scalable for millions of users`

Those prompts invite Copilot to over-design the project and move away from the learning goal.

## Recovery prompt when Copilot starts drifting

If Copilot begins adding too much complexity, use this reset prompt:

> Return to the repo rules in AGENTS.md. Keep this as a local-only teaching project with React + Vite + TypeScript on the frontend, Express + TypeScript on the backend, and SQLite for storage. Remove unnecessary complexity and continue with the smallest working next step.

## Completion rule

Copilot should treat a task as complete only after it has checked the result in the most relevant way available.

Use this order of preference:

1. run the existing automated tests for the code that changed,
2. run the relevant build or type-check command,
3. run lint if the repository already uses it,
4. if no automated checks exist yet, run a small local smoke check such as starting the app, hitting a health endpoint, or loading the page.

If a check fails, Copilot should say the work is **not done yet**, fix the issue if possible, and only then report completion.

## Definition of success

The scaffold is doing its job when a student can quickly get to:

- a frontend page,
- an API endpoint,
- a local SQLite database,
- one complete CRUD-style feature,
- a short explanation of what each part does.

## Teaching notes

This repo is designed so Copilot has a **clear architectural default** and a **narrow operating space**. The main control mechanism is `AGENTS.md`, which tells Copilot how to behave when prompts are vague, too broad, or contradictory.

If you later add code to this repository, keep the same principle: **simple, local, incremental, understandable**.
