const initialTasks = [
  { text: "Повторити заклинання Експектo Патронум", completed: true, priority: "high" },
  { text: "Купити нові мантії в Алеї Діаґон", completed: false, priority: "medium" },
  { text: "Погодувати Гедвіґ", completed: false, priority: "low" },
  { text: "Здати іспит з Травології (Мандрагори)", completed: true, priority: "high" }
];
const todoList = document.getElementById("todo-list");
const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const todoInput = document.getElementById("todo-input");
const prioritySelect = document.getElementById("priority-select");
const addBtn = document.getElementById("add-btn");
const clearCompletedBtn = document.getElementById("clear-completed-btn");
function updateCounters() {
  const items = todoList.querySelectorAll("li");
  const completedItems = todoList.querySelectorAll("li.completed");
  
  totalCount.innerText = items.length;
  completedCount.innerText = completedItems.length;
}
function createTaskElement(taskObj) {
  const li = document.createElement("li");
  li.innerText = taskObj.text;
  li.classList.add(`priority-${taskObj.priority}`);
  if (taskObj.completed) {
      li.classList.add("completed");
  }
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "❌";
  deleteBtn.classList.add("delete-btn");
  li.appendChild(deleteBtn);

  return li;
}
function renderInitialTasks() {
  initialTasks.forEach(task => {
      const taskElement = createTaskElement(task);
      todoList.appendChild(taskElement); 
  });
  updateCounters();
}
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (text === "") return; 

  const newTask = {
      text: text,
      completed: false,
      priority: prioritySelect.value
  };

  const taskElement = createTaskElement(newTask);
  todoList.appendChild(taskElement)
  
  todoInput.value = ""; 
  updateCounters();
});
todoList.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
      const li = event.target.parentElement;
      li.remove();
      updateCounters();
      return;
  }
  if (event.target.tagName === "LI") {
      event.target.classList.toggle("completed");
      updateCounters();
  }
});
clearCompletedBtn.addEventListener("click", () => {
  const completedTasks = todoList.querySelectorAll("li.completed");
  completedTasks.forEach(task => task.remove()); // Видаляємо всі виконані
  updateCounters();
});

// Запуск при завантаженні
renderInitialTasks();