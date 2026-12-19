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

test("新增任務後會出現在清單並寫入儲存", () => {
  const storage = memoryStorage();
  const store = createTaskStore(storage);
  const result = store.add("  買牛奶  ");

  assert.equal(result.ok, true);
  assert.equal(result.task.title, "買牛奶");
  assert.equal(result.task.done, false);
  assert.deepEqual(store.list(), [result.task]);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY)), [result.task]);
});

test("空白任務不會被新增", () => {
  const store = createTaskStore(memoryStorage());
  const result = store.add("   ");

  assert.equal(result.ok, false);
  assert.equal(result.error, "任務內容不能空白。");
  assert.deepEqual(store.list(), []);
});
