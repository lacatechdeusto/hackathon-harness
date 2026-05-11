import cors from "cors";
import express from "express";

import { createTask, deleteTask, listTasks, updateTaskDone } from "./db.js";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);
app.use(express.json());

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/tasks", (_request, response) => {
  response.json({ tasks: listTasks() });
});

app.post("/api/tasks", (request, response) => {
  const { title } = request.body as { title?: unknown };

  if (typeof title !== "string" || title.trim().length === 0) {
    response.status(400).json({ error: "Task title is required." });
    return;
  }

  const task = createTask(title);
  response.status(201).json({ task });
});

app.patch("/api/tasks/:taskId", (request, response) => {
  const taskId = Number(request.params.taskId);
  const { done } = request.body as { done?: unknown };

  if (!Number.isInteger(taskId) || taskId <= 0) {
    response.status(400).json({ error: "Task id must be a positive integer." });
    return;
  }

  if (typeof done !== "boolean") {
    response.status(400).json({ error: "Task done must be a boolean." });
    return;
  }

  const task = updateTaskDone(taskId, done);

  if (!task) {
    response.status(404).json({ error: "Task not found." });
    return;
  }

  response.json({ task });
});

app.delete("/api/tasks/:taskId", (request, response) => {
  const taskId = Number(request.params.taskId);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    response.status(400).json({ error: "Task id must be a positive integer." });
    return;
  }

  const deleted = deleteTask(taskId);

  if (!deleted) {
    response.status(404).json({ error: "Task not found." });
    return;
  }

  response.status(204).send();
});

app.listen(port, () => {
  console.log(`Task API running on http://localhost:${port}`);
});
