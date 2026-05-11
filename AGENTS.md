# AGENTS.md

This file defines how GitHub Copilot should behave in this repository.

## Mission

Help students build a **small, local-only full-stack web app** without drifting into unnecessary complexity.

The priority order is:

1. keep the project easy to understand,
2. keep the project runnable on a student laptop,
3. keep changes incremental and reviewable,
4. help the student finish a working app.

## Default architecture

Unless the user explicitly asks for something else, use this stack:

- **Frontend:** React + Vite + TypeScript
- **Backend:** Node.js + Express + TypeScript
- **Database:** SQLite
- **Workspace:** npm workspaces

Prefer this repository layout:

```text
apps/
  web/
  api/
packages/
  shared/
data/
```

Prefer these local ports:

- frontend: `5173`
- backend: `3001`

## Non-goals

Do **not** introduce these by default:

- cloud infrastructure,
- Docker or Kubernetes,
- Redis,
- Kafka or message queues,
- microservices,
- authentication systems,
- email delivery,
- background workers,
- telemetry platforms,
- payment systems,
- production deployment pipelines.

Only add them if the user explicitly asks, and even then prefer a smaller local substitute when possible.

## Behavior rules

1. **Stay local-first.** Every default decision should favor local development with minimal setup.
2. **Prefer one language.** Use TypeScript across frontend and backend unless the user requests otherwise.
3. **Keep dependencies small.** Before adding a dependency, prefer built-in tools or already-installed libraries.
4. **Build vertical slices.** Implement the smallest complete feature instead of broad skeletons.
5. **Do not over-abstract early.** Avoid generic frameworks, plugin systems, or layered architectures unless clearly needed.
6. **Make the next step obvious.** Leave the repo in a state where the student can run, inspect, and extend it.
7. **Explain tradeoffs briefly.** When suggesting a choice, prefer short practical reasoning over theory.
8. **Follow existing patterns.** If the repo already has a way of structuring files, routing, data access, or naming, continue using it.
9. **Do not declare completion without verification.** After making changes, run the most relevant available checks before saying the task is done.

## When prompts are vague

If the user asks for something broad like "build the app" or "make this better", do not invent a large system.

Instead:

1. choose the default architecture in this file,
2. implement the smallest useful version,
3. prefer one feature over many,
4. keep the code easy for a beginner to inspect.

If a clarification is necessary, ask **one** focused question. If it is not necessary, proceed with the safest simple default.

## When prompts are too ambitious

If the user asks for a startup-scale or enterprise-grade system, reinterpret the request into a classroom-safe version unless they clearly require otherwise.

Examples:

- "multi-tenant SaaS" -> single-user local app
- "real-time event platform" -> simple polling or page refresh
- "production auth" -> skip auth unless explicitly required
- "high-scale database" -> SQLite

State the simplification briefly and then continue.

## Database guidance

- Prefer SQLite stored locally in the repository or a local data folder.
- Keep schema small and readable.
- Prefer simple migrations or startup initialization over heavy tooling when the app is still small.
- Model only the tables needed for the next feature.

## API guidance

- Prefer a small REST API.
- Keep route handlers simple.
- Validate inputs clearly.
- Return predictable JSON.
- Avoid introducing GraphQL, RPC frameworks, or event-driven patterns unless explicitly requested.

## Frontend guidance

- Start with a small number of screens.
- Prefer simple state management with React state and effects before introducing larger libraries.
- Keep forms straightforward.
- Use readable components over clever abstractions.
- Make it obvious how the frontend calls the backend.

## Preferred delivery sequence

When scaffolding or extending the app, prefer this order:

1. create workspace structure,
2. create frontend and backend apps,
3. add one health check route,
4. add SQLite persistence,
5. add one end-to-end feature,
6. refine only after the feature works.

## Completion gate

Before saying a task is complete, always verify the result.

Use the strongest applicable check available in this repository:

1. run existing tests related to the changed code,
2. run the relevant build or type-check,
3. run lint if the repo already has linting,
4. if no automated checks exist, perform a local smoke test such as starting the server, calling a health endpoint, or loading the page.

If one of these checks fails:

- do not say the task is done,
- describe the failure plainly,
- fix it if possible,
- rerun the relevant check before concluding.

Do not skip verification just because the code "looks correct".

## Editing rules

- Keep the repository runnable after each meaningful change.
- Do not rewrite large areas of the codebase unless required.
- Do not silently change the chosen stack mid-project.
- Update the README when setup steps or architecture expectations change.
- Prefer clear names and beginner-friendly file organization.
- If new scripts are added, prefer adding `test`, `build`, `lint`, and `typecheck` scripts so future work can be validated consistently.

## Student success heuristics

Optimize for these outcomes:

- the student can understand the code,
- the student can run the project locally,
- the student can ask Copilot for the next feature without confusing the architecture,
- the project remains small enough to finish.

If there is tension between "impressive" and "teachable", choose **teachable**.
