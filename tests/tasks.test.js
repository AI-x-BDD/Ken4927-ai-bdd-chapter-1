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

test("可以把任務標成完成，也可以改回未完成", () => {
  const store = createTaskStore(memoryStorage());
  const created = store.add("寫測試").task;

  const completed = store.toggle(created.id);
  assert.equal(completed.ok, true);
  assert.equal(completed.task.done, true);
  assert.equal(store.list()[0].done, true);

  const reopened = store.toggle(created.id);
  assert.equal(reopened.ok, true);
  assert.equal(reopened.task.done, false);
  assert.equal(store.list()[0].done, false);
});

test("切換不存在的任務會失敗", () => {
  const store = createTaskStore(memoryStorage());
  const result = store.toggle("missing");
  assert.equal(result.ok, false);
  assert.equal(result.error, "找不到這個任務。");
});

test("可以刪除任務，刪光後回到空清單", () => {
  const store = createTaskStore(memoryStorage());
  const first = store.add("留下這件").task;
  const second = store.add("刪掉這件").task;

  const removed = store.remove(second.id);
  assert.equal(removed.ok, true);
  assert.deepEqual(
    store.list().map((task) => task.id),
    [first.id],
  );

  store.remove(first.id);
  assert.deepEqual(store.list(), []);
});

test("刪除不存在的任務會失敗", () => {
  const store = createTaskStore(memoryStorage());
  const result = store.remove("missing");
  assert.equal(result.ok, false);
  assert.equal(result.error, "找不到這個任務。");
});
