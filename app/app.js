import { createTaskStore } from "./tasks.js";

const store = createTaskStore(window.localStorage);
const listElement = document.querySelector("#task-list");
const emptyElement = document.querySelector("#empty-state");

function render() {
  const tasks = store.list();
  listElement.replaceChildren();
  emptyElement.hidden = tasks.length > 0;

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = task.done ? "task task--done" : "task";
    item.textContent = task.title;
    listElement.append(item);
  }
}

render();
