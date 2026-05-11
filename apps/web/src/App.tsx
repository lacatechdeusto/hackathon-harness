import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Task } from "@hackathon/shared";

const apiBaseUrl = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: {
      "Content-Type": "application/json"
    },
    ...options
  });

  if (!response.ok) {
    const errorBody = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(errorBody?.error ?? "Something went wrong.");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remainingCount = useMemo(() => tasks.filter((task) => !task.done).length, [tasks]);

  async function loadTasks() {
    setIsLoading(true);

    try {
      const response = await request<{ tasks: Task[] }>("/api/tasks");
      setTasks(response.tasks);
      setError(null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load tasks.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadTasks();
  }, []);

  async function handleCreateTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    setIsSubmitting(true);

    try {
      await request<{ task: Task }>("/api/tasks", {
        method: "POST",
        body: JSON.stringify({ title })
      });
      setTitle("");
      await loadTasks();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not create task.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleToggleTask(task: Task) {
    setIsSubmitting(true);

    try {
      await request<{ task: Task }>(`/api/tasks/${task.id}`, {
        method: "PATCH",
        body: JSON.stringify({ done: !task.done })
      });
      await loadTasks();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not update task.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteTask(taskId: number) {
    setIsSubmitting(true);

    try {
      await request<void>(`/api/tasks/${taskId}`, {
        method: "DELETE"
      });
      await loadTasks();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not delete task.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="app-shell">
      <section className="panel">
        <p className="eyebrow">Local-only demo app</p>
        <h1>Task Tracker</h1>
        <p className="subtitle">Create tasks, mark them as done, and delete them when you are finished.</p>

        <form className="task-form" onSubmit={handleCreateTask}>
          <label className="sr-only" htmlFor="title">
            New task title
          </label>
          <input
            id="title"
            name="title"
            placeholder="Add a new task"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            disabled={isSubmitting}
          />
          <button type="submit" disabled={isSubmitting}>
            Add task
          </button>
        </form>

        <div className="summary">
          <span>{tasks.length} total</span>
          <span>{remainingCount} left</span>
        </div>

        {error ? <p className="error-banner">{error}</p> : null}

        {isLoading ? (
          <p className="empty-state">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Add your first one above.</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li className="task-item" key={task.id}>
                <label className="task-toggle">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => void handleToggleTask(task)}
                    disabled={isSubmitting}
                  />
                  <span className={task.done ? "task-title task-title-done" : "task-title"}>{task.title}</span>
                </label>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => void handleDeleteTask(task.id)}
                  disabled={isSubmitting}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
