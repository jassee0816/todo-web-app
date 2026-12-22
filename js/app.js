// 待办清单基础逻辑：添加、完成切换、删除、本地持久化

const STORAGE_KEY = "todo-web-app-items";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const stats = document.getElementById("stats");
const emptyTip = document.getElementById("empty-tip");

let todos = loadTodos();

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => toggleDone(todo.id));

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = todo.text;

    const delBtn = document.createElement("button");
    delBtn.className = "del-btn";
    delBtn.textContent = "删除";
    delBtn.addEventListener("click", () => removeTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(delBtn);
    list.appendChild(li);
  });

  const doneCount = todos.filter((t) => t.done).length;
  stats.textContent = `共 ${todos.length} 条，已完成 ${doneCount} 条`;
  emptyTip.style.display = todos.length ? "none" : "block";
}

function addTodo(text) {
  todos.push({
    id: Date.now(),
    text: text.trim(),
    done: false,
  });
  saveTodos();
  render();
}

function toggleDone(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveTodos();
    render();
  }
}

function removeTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTodo(text);
  input.value = "";
});

render();
