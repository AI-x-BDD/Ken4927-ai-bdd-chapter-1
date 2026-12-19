export const DEFAULT_LOCALE = "zh-Hant";
export const SUPPORTED_LOCALES = ["zh-Hant", "en", "ja"];

export const messages = {
  "zh-Hant": {
    appTitle: "任務管理",
    newTaskLabel: "新任務",
    newTaskPlaceholder: "例如：整理今天要做的事",
    addTask: "新增",
    emptyTitleError: "任務內容不能空白。",
    emptyState: "目前沒有任務。",
    taskListLabel: "任務列表",
    markDone: "將「{title}」標為完成",
    markUndone: "將「{title}」標為未完成",
    removeTask: "刪除",
    removeTaskAria: "刪除「{title}」",
    languageLabel: "語言",
    localeName: "繁體中文",
  },
  en: {
    appTitle: "Task Manager",
    newTaskLabel: "New task",
    newTaskPlaceholder: "e.g. Plan today's work",
    addTask: "Add",
    emptyTitleError: "Task cannot be empty.",
    emptyState: "No tasks yet.",
    taskListLabel: "Task list",
    markDone: 'Mark "{title}" as done',
    markUndone: 'Mark "{title}" as not done',
    removeTask: "Delete",
    removeTaskAria: 'Delete "{title}"',
    languageLabel: "Language",
    localeName: "English",
  },
  ja: {
    appTitle: "タスク管理",
    newTaskLabel: "新しいタスク",
    newTaskPlaceholder: "例：今日やることを整理する",
    addTask: "追加",
    emptyTitleError: "タスク内容を空にできません。",
    emptyState: "タスクはまだありません。",
    taskListLabel: "タスク一覧",
    markDone: "「{title}」を完了にする",
    markUndone: "「{title}」を未完了にする",
    removeTask: "削除",
    removeTaskAria: "「{title}」を削除",
    languageLabel: "言語",
    localeName: "日本語",
  },
};

export function t(locale, key, vars = {}) {
  const table = messages[locale] ?? messages[DEFAULT_LOCALE];
  const template = table[key] ?? messages[DEFAULT_LOCALE][key];
  if (template == null) {
    return key;
  }

  return String(template).replace(/\{(\w+)\}/g, (_, name) =>
    vars[name] == null ? `{${name}}` : String(vars[name]),
  );
}

export function listMessageKeys(locale = DEFAULT_LOCALE) {
  return Object.keys(messages[locale] ?? {});
}
