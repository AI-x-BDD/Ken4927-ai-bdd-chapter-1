import { createTaskStore } from "./tasks.js";

const store = createTaskStore(window.localStorage);
const listElement = document.querySelector("#task-list");
const emptyElement = document.querySelector("#empty-state");
const formElement = document.querySelector("#add-form");
const titleElement = document.querySelector("#task-title");
const errorElement = document.querySelector("#form-error");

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

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = store.add(titleElement.value);
  if (!result.ok) {
    errorElement.hidden = false;
    errorElement.textContent = result.error;
    titleElement.focus();
    return;
  }

  errorElement.hidden = true;
  errorElement.textContent = "";
  titleElement.value = "";
  render();
  titleElement.focus();
});

render();
