export const STORAGE_KEY = "ken4927.tasks.v1";

function isTask(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.done === "boolean"
  );
}

export function createTaskStore(storage) {
  function readTasks() {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw == null || raw === "") {
      return [];
    }

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(isTask);
    } catch {
      return [];
    }
  }

  function writeTasks(tasks) {
    storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function createId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  return {
    list() {
      return readTasks();
    },
    add(title) {
      const trimmed = String(title ?? "").trim();
      if (!trimmed) {
        return { ok: false, error: "任務內容不能空白。" };
      }

      const tasks = readTasks();
      const task = { id: createId(), title: trimmed, done: false };
      writeTasks([...tasks, task]);
      return { ok: true, task };
    },
    toggle(id) {
      const tasks = readTasks();
      const index = tasks.findIndex((task) => task.id === id);
      if (index === -1) {
        return { ok: false, error: "找不到這個任務。" };
      }

      const updated = { ...tasks[index], done: !tasks[index].done };
      const next = tasks.slice();
      next[index] = updated;
      writeTasks(next);
      return { ok: true, task: updated };
    },
    remove(id) {
      const tasks = readTasks();
      const next = tasks.filter((task) => task.id !== id);
      if (next.length === tasks.length) {
        return { ok: false, error: "找不到這個任務。" };
      }

      writeTasks(next);
      return { ok: true };
    },
  };
}
