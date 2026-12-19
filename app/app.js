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

    const label = document.createElement("label");
    label.className = "task__label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.dataset.taskId = task.id;
    checkbox.setAttribute("aria-label", `將「${task.title}」標為${task.done ? "未完成" : "完成"}`);

    const title = document.createElement("span");
    title.textContent = task.title;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "task__remove";
    removeButton.dataset.taskId = task.id;
    removeButton.textContent = "刪除";
    removeButton.setAttribute("aria-label", `刪除「${task.title}」`);

    label.append(checkbox, title);
    item.append(label, removeButton);
    listElement.append(item);
  }
}

listElement.addEventListener("change", (event) => {
  const checkbox = event.target;
  if (!(checkbox instanceof HTMLInputElement) || checkbox.type !== "checkbox") {
    return;
  }

  store.toggle(checkbox.dataset.taskId);
  render();
});

listElement.addEventListener("click", (event) => {
  const button = event.target;
  if (!(button instanceof HTMLButtonElement) || !button.classList.contains("task__remove")) {
    return;
  }

  store.remove(button.dataset.taskId);
  render();
});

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
