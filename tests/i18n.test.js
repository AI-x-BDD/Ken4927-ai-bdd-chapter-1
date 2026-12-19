import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  listMessageKeys,
  messages,
  t,
} from "../app/i18n.js";

test("預設語系是繁體中文", () => {
  assert.equal(DEFAULT_LOCALE, "zh-Hant");
  assert.ok(messages[DEFAULT_LOCALE]);
});

test("繁中詞庫含有任務管理介面需要的字串", () => {
  const keys = listMessageKeys("zh-Hant");
  for (const key of [
    "appTitle",
    "newTaskLabel",
    "newTaskPlaceholder",
    "addTask",
    "emptyTitleError",
    "emptyState",
    "taskListLabel",
    "markDone",
    "markUndone",
    "removeTask",
    "removeTaskAria",
    "languageLabel",
    "localeName",
  ]) {
    assert.ok(keys.includes(key), `缺少 ${key}`);
    assert.equal(typeof t("zh-Hant", key), "string");
    assert.notEqual(t("zh-Hant", key), key);
  }
});

test("繁中字串與目前畫面一致", () => {
  assert.equal(t("zh-Hant", "appTitle"), "任務管理");
  assert.equal(t("zh-Hant", "newTaskLabel"), "新任務");
  assert.equal(t("zh-Hant", "addTask"), "新增");
  assert.equal(t("zh-Hant", "emptyTitleError"), "任務內容不能空白。");
  assert.equal(t("zh-Hant", "emptyState"), "目前沒有任務。");
  assert.equal(t("zh-Hant", "removeTask"), "刪除");
});

test("可以用任務名稱填入無障礙標籤", () => {
  assert.equal(
    t("zh-Hant", "markDone", { title: "寫 brief" }),
    "將「寫 brief」標為完成",
  );
  assert.equal(
    t("zh-Hant", "markUndone", { title: "寫 brief" }),
    "將「寫 brief」標為未完成",
  );
  assert.equal(
    t("zh-Hant", "removeTaskAria", { title: "寫 brief" }),
    "刪除「寫 brief」",
  );
});

test("未知語系會退回繁體中文", () => {
  assert.equal(t("fr", "appTitle"), "任務管理");
});

test("英文詞庫與繁中詞庫有相同的鍵", () => {
  assert.deepEqual(listMessageKeys("en").sort(), listMessageKeys("zh-Hant").sort());
});

test("英文詞庫含有任務管理介面需要的字串", () => {
  for (const key of listMessageKeys("zh-Hant")) {
    assert.equal(typeof t("en", key), "string");
    assert.notEqual(t("en", key), key);
    assert.notEqual(t("en", key), t("zh-Hant", key));
  }
});

test("英文字串可供介面使用", () => {
  assert.equal(t("en", "appTitle"), "Task Manager");
  assert.equal(t("en", "newTaskLabel"), "New task");
  assert.equal(t("en", "addTask"), "Add");
  assert.equal(t("en", "emptyTitleError"), "Task cannot be empty.");
  assert.equal(t("en", "emptyState"), "No tasks yet.");
  assert.equal(t("en", "removeTask"), "Delete");
});

test("英文無障礙標籤可以填入任務名稱", () => {
  assert.equal(t("en", "markDone", { title: "Write brief" }), 'Mark "Write brief" as done');
  assert.equal(
    t("en", "markUndone", { title: "Write brief" }),
    'Mark "Write brief" as not done',
  );
  assert.equal(t("en", "removeTaskAria", { title: "Write brief" }), 'Delete "Write brief"');
});

test("支援的語系是繁體中文、英文與日文", () => {
  assert.deepEqual(SUPPORTED_LOCALES, ["zh-Hant", "en", "ja"]);
  assert.equal(t("zh-Hant", "languageLabel"), "語言");
  assert.equal(t("en", "languageLabel"), "Language");
  assert.equal(t("ja", "languageLabel"), "言語");
  assert.equal(t("zh-Hant", "localeName"), "繁體中文");
  assert.equal(t("en", "localeName"), "English");
  assert.equal(t("ja", "localeName"), "日本語");
});

test("日文詞庫與繁中詞庫有相同的鍵", () => {
  assert.deepEqual(listMessageKeys("ja").sort(), listMessageKeys("zh-Hant").sort());
});

test("日文詞庫含有任務管理介面需要的字串", () => {
  for (const key of listMessageKeys("zh-Hant")) {
    assert.equal(typeof t("ja", key), "string");
    assert.notEqual(t("ja", key), key);
    assert.notEqual(t("ja", key), t("zh-Hant", key));
  }
});

test("日文字串可供介面使用", () => {
  assert.equal(t("ja", "appTitle"), "タスク管理");
  assert.equal(t("ja", "newTaskLabel"), "新しいタスク");
  assert.equal(t("ja", "addTask"), "追加");
  assert.equal(t("ja", "emptyTitleError"), "タスク内容を空にできません。");
  assert.equal(t("ja", "emptyState"), "タスクはまだありません。");
  assert.equal(t("ja", "removeTask"), "削除");
});

test("日文無障礙標籤可以填入任務名稱", () => {
  assert.equal(t("ja", "markDone", { title: "briefを書く" }), "「briefを書く」を完了にする");
  assert.equal(
    t("ja", "markUndone", { title: "briefを書く" }),
    "「briefを書く」を未完了にする",
  );
  assert.equal(t("ja", "removeTaskAria", { title: "briefを書く" }), "「briefを書く」を削除");
});
