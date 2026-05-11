import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import Database from "better-sqlite3";

type TaskRow = {
  id: number;
  title: string;
  done: number;
  created_at: string;
};

export type Task = {
  id: number;
  title: string;
  done: boolean;
  createdAt: string;
};

const apiRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)), "..");
const repoRoot = path.resolve(apiRoot, "..", "..");
const dataDirectory = path.join(repoRoot, "data");
const databasePath = path.join(dataDirectory, "tasks.db");

fs.mkdirSync(dataDirectory, { recursive: true });

const database = new Database(databasePath);

database.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL CHECK(length(trim(title)) > 0),
    done INTEGER NOT NULL DEFAULT 0 CHECK(done IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

const listTasksStatement = database.prepare<[], TaskRow>(`
  SELECT id, title, done, created_at
  FROM tasks
  ORDER BY done ASC, id DESC
`);

const createTaskStatement = database.prepare<[string]>(`
  INSERT INTO tasks (title)
  VALUES (?)
`);

const getTaskStatement = database.prepare<[number], TaskRow>(`
  SELECT id, title, done, created_at
  FROM tasks
  WHERE id = ?
`);

const updateTaskStatement = database.prepare<[number, number]>(`
  UPDATE tasks
  SET done = ?
  WHERE id = ?
`);

const deleteTaskStatement = database.prepare<[number]>(`
  DELETE FROM tasks
  WHERE id = ?
`);

function toTask(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    done: Boolean(row.done),
    createdAt: row.created_at
  };
}

export function listTasks(): Task[] {
  return listTasksStatement.all().map(toTask);
}

export function createTask(title: string): Task {
  const normalizedTitle = title.trim();
  const result = createTaskStatement.run(normalizedTitle);
  const task = getTaskStatement.get(Number(result.lastInsertRowid));

  if (!task) {
    throw new Error("Task insert succeeded but the task could not be reloaded.");
  }

  return toTask(task);
}

export function updateTaskDone(id: number, done: boolean): Task | null {
  const result = updateTaskStatement.run(done ? 1 : 0, id);

  if (result.changes === 0) {
    return null;
  }

  const task = getTaskStatement.get(id);

  if (!task) {
    throw new Error("Task update succeeded but the task could not be reloaded.");
  }

  return toTask(task);
}

export function deleteTask(id: number): boolean {
  return deleteTaskStatement.run(id).changes > 0;
}
