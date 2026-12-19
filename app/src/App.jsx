import { useEffect, useMemo, useState } from "react";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, t } from "../i18n.js";
import { createTaskStore } from "../tasks.js";

export function App() {
  const store = useMemo(() => createTaskStore(window.localStorage), []);
  const [tasks, setTasks] = useState(() => store.list());
  const [title, setTitle] = useState("");
  const [errorKey, setErrorKey] = useState("");
  const [locale, setLocale] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t(locale, "appTitle");
  }, [locale]);

  function handleSubmit(event) {
    event.preventDefault();
    const result = store.add(title);
    if (!result.ok) {
      setErrorKey("emptyTitleError");
      return;
    }

    setErrorKey("");
    setTitle("");
    setTasks(store.list());
  }

  function handleToggle(id) {
    store.toggle(id);
    setTasks(store.list());
  }

  function handleRemove(id) {
    store.remove(id);
    setTasks(store.list());
  }

  return (
    <main className="page">
      <div className="page__header">
        <h1>{t(locale, "appTitle")}</h1>
        <div className="locale-switch" role="group" aria-label={t(locale, "languageLabel")}>
          {SUPPORTED_LOCALES.map((code) => (
            <button
              key={code}
              type="button"
              className={code === locale ? "locale-switch__button is-active" : "locale-switch__button"}
              aria-pressed={code === locale}
              onClick={() => setLocale(code)}
            >
              {t(code, "localeName")}
            </button>
          ))}
        </div>
      </div>
      <form className="add-form" onSubmit={handleSubmit}>
        <label htmlFor="task-title">{t(locale, "newTaskLabel")}</label>
        <div className="add-form__row">
          <input
            id="task-title"
            name="title"
            type="text"
            maxLength={120}
            autoComplete="off"
            placeholder={t(locale, "newTaskPlaceholder")}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <button type="submit">{t(locale, "addTask")}</button>
        </div>
        {errorKey ? <p className="form-error">{t(locale, errorKey)}</p> : null}
      </form>
      {tasks.length === 0 ? (
        <p className="empty-state">{t(locale, "emptyState")}</p>
      ) : null}
      <ul className="task-list" aria-label={t(locale, "taskListLabel")}>
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? "task task--done" : "task"}>
            <label className="task__label">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task.id)}
                aria-label={t(locale, task.done ? "markUndone" : "markDone", {
                  title: task.title,
                })}
              />
              <span>{task.title}</span>
            </label>
            <button
              type="button"
              className="task__remove"
              onClick={() => handleRemove(task.id)}
              aria-label={t(locale, "removeTaskAria", { title: task.title })}
            >
              {t(locale, "removeTask")}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
