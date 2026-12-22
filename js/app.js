// 待办清单逻辑：添加、优先级标记、按优先级筛选、完成切换、删除、本地持久化

const STORAGE_KEY = "todo-web-app-items";

const PRIORITY_LABEL = {
  high: "高",
  medium: "中",
  low: "低",
};

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const prioritySelect = document.getElementById("priority-select");
const list = document.getElementById("todo-list");
const stats = document.getElementById("stats");
const emptyTip = document.getElementById("empty-tip");
const filterBar = document.getElementById("filter-bar");

let todos = loadTodos();
let currentFilter = "all"; // all | high | medium | low

function loadTodos() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    // 兼容旧数据：未带优先级的事项按“中”处理
    return data.map((t) => ({
      ...t,
      priority: t.priority || "medium",
    }));
  } catch (e) {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function visibleTodos() {
  if (currentFilter === "all") return todos;
  return todos.filter((t) => t.priority === currentFilter);
}

function render() {
  list.innerHTML = "";
  const visible = visibleTodos();

  visible.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => toggleDone(todo.id));

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = todo.text;

    const tag = document.createElement("span");
    tag.className = "priority-tag " + todo.priority;
    tag.textContent = PRIORITY_LABEL[todo.priority] || "中";

    const delBtn = document.createElement("button");
    delBtn.className = "del-btn";
    delBtn.textContent = "删除";
    delBtn.addEventListener("click", () => removeTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(tag);
    li.appendChild(text);
    li.appendChild(delBtn);
    list.appendChild(li);
  });

  const doneCount = todos.filter((t) => t.done).length;
  const highCount = todos.filter((t) => t.priority === "high").length;
  const mediumCount = todos.filter((t) => t.priority === "medium").length;
  const lowCount = todos.filter((t) => t.priority === "low").length;
  stats.textContent = `共 ${todos.length} 条，已完成 ${doneCount} 条；高 ${highCount} / 中 ${mediumCount} / 低 ${lowCount}`;
  emptyTip.style.display = todos.length ? "none" : "block";
}

function addTodo(text, priority) {
  todos.push({
    id: Date.now(),
    text: text.trim(),
    done: false,
    priority: priority || "medium",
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
  addTodo(text, prioritySelect.value);
  input.value = "";
});

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  document.querySelectorAll(".filter-btn").forEach((b) =>
    b.classList.toggle("active", b === btn)
  );
  render();
});

render();
