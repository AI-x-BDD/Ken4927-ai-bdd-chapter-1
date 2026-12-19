import { useMemo, useState } from "react";
import { createTaskStore } from "../tasks.js";

export function App() {
  const store = useMemo(() => createTaskStore(window.localStorage), []);
  const [tasks, setTasks] = useState(() => store.list());
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const result = store.add(title);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError("");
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
      <h1>任務管理</h1>
      <form className="add-form" onSubmit={handleSubmit}>
        <label htmlFor="task-title">新任務</label>
        <div className="add-form__row">
          <input
            id="task-title"
            name="title"
            type="text"
            maxLength={120}
            autoComplete="off"
            placeholder="例如：整理今天要做的事"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <button type="submit">新增</button>
        </div>
        {error ? <p className="form-error">{error}</p> : null}
      </form>
      {tasks.length === 0 ? (
        <p className="empty-state">目前沒有任務。</p>
      ) : null}
      <ul className="task-list" aria-label="任務列表">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? "task task--done" : "task"}>
            <label className="task__label">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task.id)}
                aria-label={`將「${task.title}」標為${task.done ? "未完成" : "完成"}`}
              />
              <span>{task.title}</span>
            </label>
            <button
              type="button"
              className="task__remove"
              onClick={() => handleRemove(task.id)}
              aria-label={`刪除「${task.title}」`}
            >
              刪除
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
