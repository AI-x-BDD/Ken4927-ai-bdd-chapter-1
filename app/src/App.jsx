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
    <main className="mx-auto mt-12 w-[min(40rem,calc(100%-2rem))] rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col items-stretch justify-between gap-4 min-[28rem]:flex-row min-[28rem]:items-start">
        <h1 className="m-0 text-3xl font-semibold">{t(locale, "appTitle")}</h1>
        <div className="flex shrink-0 gap-1.5" role="group" aria-label={t(locale, "languageLabel")}>
          {SUPPORTED_LOCALES.map((code) => (
            <button
              key={code}
              type="button"
              className={
                code === locale
                  ? "cursor-pointer rounded-md border border-emerald-700 bg-emerald-700 px-2.5 py-1.5 font-[inherit] text-white"
                  : "cursor-pointer rounded-md border border-stone-300 bg-transparent px-2.5 py-1.5 font-[inherit] text-stone-800"
              }
              aria-pressed={code === locale}
              onClick={() => setLocale(code)}
            >
              {t(code, "localeName")}
            </button>
          ))}
        </div>
      </div>
      <form className="mb-5" onSubmit={handleSubmit}>
        <label className="mb-1.5 block" htmlFor="task-title">
          {t(locale, "newTaskLabel")}
        </label>
        <div className="flex gap-2">
          <input
            id="task-title"
            name="title"
            type="text"
            maxLength={120}
            autoComplete="off"
            placeholder={t(locale, "newTaskPlaceholder")}
            className="min-w-0 flex-1 rounded-lg border border-stone-300 px-3 py-2 font-[inherit]"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg border-0 bg-emerald-700 px-3.5 py-2 font-[inherit] text-white"
          >
            {t(locale, "addTask")}
          </button>
        </div>
        {errorKey ? <p className="mt-2 mb-0 text-red-700">{t(locale, errorKey)}</p> : null}
      </form>
      {tasks.length === 0 ? (
        <p className="m-0 text-stone-500">{t(locale, "emptyState")}</p>
      ) : null}
      <ul className="m-0 list-none p-0" aria-label={t(locale, "taskListLabel")}>
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between gap-3 border-t border-stone-200 py-3"
          >
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task.id)}
                aria-label={t(locale, task.done ? "markUndone" : "markDone", {
                  title: task.title,
                })}
              />
              <span className={task.done ? "text-stone-500 line-through" : undefined}>
                {task.title}
              </span>
            </label>
            <button
              type="button"
              className="cursor-pointer rounded-md border border-stone-300 bg-transparent px-2.5 py-1.5 font-[inherit] text-stone-800"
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
