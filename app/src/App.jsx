import { useMemo, useState } from "react";
import { createTaskStore } from "../tasks.js";

export function App() {
  const store = useMemo(() => createTaskStore(window.localStorage), []);
  const [tasks] = useState(() => store.list());

  return (
    <main className="page">
      <h1>任務管理</h1>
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
                readOnly
                aria-label={`將「${task.title}」標為${task.done ? "未完成" : "完成"}`}
              />
              <span>{task.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </main>
  );
}
