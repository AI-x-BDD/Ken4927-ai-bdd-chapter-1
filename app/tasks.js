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

  return {
    list() {
      return readTasks();
    },
  };
}
