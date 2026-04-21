const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("todo-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

if (localStorage.getItem("tasks")) {
  tasks = JSON.parse(localStorage.getItem("tasks"));
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    if (currentFilter === "active" && task.completed) return;
    if (currentFilter === "completed" && !task.completed) return;

    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
            <span class="task-text">${task.text}</span>
            <button class="delete-btn">Delete</button>
        `;

    const textSpan = li.querySelector(".task-text");
    textSpan.onclick = () => {
      tasks[index].completed = !task.completed;
      saveTasks();
      renderTasks();
    };

    li.querySelector(".delete-btn").onclick = (e) => {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    taskList.appendChild(li);
  });

  const pending = tasks.filter((t) => !t.completed).length;
  taskCount.innerText = `${pending} task${pending !== 1 ? "s" : ""} left`;
}

function saveAndRefresh() {
  saveTasks();
  renderTasks();
}

todoForm.onsubmit = function (e) {
  e.preventDefault();
  let text = taskInput.value.trim();

  if (text === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({ text: text, completed: false });
  taskInput.value = "";
  saveAndRefresh();
};

filterBtns.forEach((btn) => {
  btn.onclick = () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderTasks();
  };
});

clearCompletedBtn.onclick = () => {
  tasks = tasks.filter((t) => !t.completed);
  saveAndRefresh();
};

renderTasks();
