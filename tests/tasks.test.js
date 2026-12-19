import test from "node:test";
import assert from "node:assert/strict";
import { createTaskStore, STORAGE_KEY } from "../app/tasks.js";

function memoryStorage(seed = {}) {
  const data = { ...seed };
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = String(value);
    },
  };
}

test("沒有資料時列出空清單", () => {
  const store = createTaskStore(memoryStorage());
  assert.deepEqual(store.list(), []);
});

test("列出已儲存的任務", () => {
  const tasks = [
    { id: "1", title: "寫 brief", done: false },
    { id: "2", title: "切薄片", done: true },
  ];
  const store = createTaskStore(
    memoryStorage({ [STORAGE_KEY]: JSON.stringify(tasks) }),
  );
  assert.deepEqual(store.list(), tasks);
});

test("損壞資料時回傳空清單", () => {
  const store = createTaskStore(memoryStorage({ [STORAGE_KEY]: "{bad" }));
  assert.deepEqual(store.list(), []);
});
