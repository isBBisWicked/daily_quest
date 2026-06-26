const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const xpElement = document.getElementById("xp");
const levelElement = document.getElementById("level");
const completedElement = document.getElementById("completed");
const streakElement = document.getElementById("streak");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const emptyMessage = document.getElementById("emptyMessage");
const resetBtn = document.getElementById("resetBtn");

const STORAGE_KEY = "dailyQuestTasks";

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: Date.now(), title: "Studiare almeno 30 minuti", done: false },
  { id: Date.now() + 1, title: "Fare una cosa importante", done: false },
  { id: Date.now() + 2, title: "Programmare qualcosa", done: false }
];

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  const completedTasks = tasks.filter(task => task.done).length;
  const totalTasks = tasks.length;
  const xp = completedTasks * 20;
  const level = Math.floor(xp / 100) + 1;
  const progress = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  xpElement.textContent = `${xp} XP`;
  levelElement.textContent = level;
  completedElement.textContent = `${completedTasks} / ${totalTasks}`;
  streakElement.textContent = completedTasks;
  progressText.textContent = `${progress}%`;
  progressFill.style.width = `${progress}%`;

  emptyMessage.style.display = totalTasks === 0 ? "block" : "none";

  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task ${task.done ? "done" : ""}`;

    item.innerHTML = `
      <input
        class="task-check"
        type="checkbox"
        ${task.done ? "checked" : ""}
        aria-label="Completa missione"
      >

      <span class="task-title">${task.title}</span>
      <span class="task-xp">+20 XP</span>

      <button class="delete-task" aria-label="Elimina missione">
        ×
      </button>
    `;

    const checkbox = item.querySelector(".task-check");
    const deleteButton = item.querySelector(".delete-task");

    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(item);
  });
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (!title) return;

  tasks.unshift({
    id: Date.now(),
    title,
    done: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
});

resetBtn.addEventListener("click", () => {
  tasks = tasks.map(task => ({
    ...task,
    done: false
  }));

  saveTasks();
  renderTasks();
});

renderTasks();