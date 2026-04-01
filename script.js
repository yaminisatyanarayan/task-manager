// ===============================
// 🔹 GLOBAL STATE (DATA STORAGE)
// ===============================

// Array to store all tasks
// 👉 Concept: Variable + Array (Data Type)
// 👉 WHY: Central place to manage app data (like React state)
let tasks = [];


// ===============================
// 🔹 DOM ELEMENT SELECTION
// ===============================

// Accessing HTML elements
// 👉 Concept: DOM Manipulation
// 👉 WHY: To connect JavaScript with UI
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");


// ===============================
// 🔹 ADD TASK (EVENT HANDLING)
// ===============================

// 👉 Concept: Event Handling + Arrow Function
// 👉 WHY: Run logic when user clicks button
addBtn.addEventListener("click", () => {

  const text = taskInput.value;

  // 👉 Concept: Type Checking (avoid empty input)
  // 👉 WHY: Prevent invalid data
  if (text === "") return;

  // 👉 Concept: Object (structured data)
  // 👉 WHY: Each task has properties (text + status)
  const newTask = {
    text,
    completed: false
  };

  // 👉 Concept: Immutability (Spread Operator)
  // 👉 WHY: Avoid modifying original array → predictable behavior
  tasks = [...tasks, newTask];

  // Re-render UI
  renderTasks();

  // Clear input
  taskInput.value = "";
});


// ===============================
// 🔹 RENDER TASKS (UI UPDATE)
// ===============================

function renderTasks(list = tasks) {

  // Clear UI before re-render
  taskList.innerHTML = "";

  // 👉 Concept: forEach (Array Method)
  // 👉 WHY: Loop through tasks to display
  list.forEach((task, index) => {

    const li = document.createElement("li");

    // 👉 Concept: Template Literals
    // 👉 WHY: Dynamic UI rendering
    li.innerHTML = `
      <span style="text-decoration:${task.completed ? "line-through" : "none"}">
        ${task.text}
      </span>

      <button onclick="toggleTask(${index})">✔</button>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    taskList.appendChild(li);
  });
}


// ===============================
// 🔹 TOGGLE TASK (map)
// ===============================

function toggleTask(index) {

  // 👉 Concept: map()
  // 👉 WHY: Update specific item in array without mutation
  tasks = tasks.map((task, i) =>
    i === index
      ? { ...task, completed: !task.completed } // toggle value
      : task
  );

  renderTasks();
}


// ===============================
// 🔹 DELETE TASK (filter)
// ===============================

function deleteTask(index) {

  // 👉 Concept: filter()
  // 👉 WHY: Remove item cleanly without modifying original array
  tasks = tasks.filter((_, i) => i !== index);

  renderTasks();
}


// ===============================
// 🔹 DEBOUNCE (PERFORMANCE)
// ===============================

function debounce(fn, delay) {

  // 👉 Concept: Closure
  // 👉 WHY: timer variable is remembered between calls
  let timer;

  return function () {

    // Clear previous timer
    clearTimeout(timer);

    // Set new delay
    timer = setTimeout(() => fn(), delay);
  };
}


// ===============================
// 🔹 SEARCH FUNCTIONALITY
// ===============================

// 👉 Concept: Event + Debouncing
// 👉 WHY: Avoid running search on every keystroke
searchInput.addEventListener(
  "input",
  debounce(() => {

    const value = searchInput.value.toLowerCase();

    // 👉 Concept: filter()
    // 👉 WHY: Get matching tasks
    const filtered = tasks.filter((task) =>
      task.text.toLowerCase().includes(value)
    );

    renderTasks(filtered);

  }, 500)
);


// ===============================
// 🔹 ASYNC (FAKE API)
// ===============================

// 👉 Concept: Promise
// 👉 WHY: Simulate backend API call
function fakeApi(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), 1000);
  });
}


// 👉 Concept: async/await
// 👉 WHY: Handle async operations cleanly
async function loadTasks() {

  const data = await fakeApi([
    { text: "Learn JavaScript", completed: false }
  ]);

  tasks = data;
  renderTasks();
}

// Call API
loadTasks();


// ===============================
// 🔹 REDUCE (AGGREGATION)
// ===============================

function showCount() {

  // 👉 Concept: reduce()
  // 👉 WHY: Aggregate data (count total tasks)
  const total = tasks.reduce((acc) => acc + 1, 0);

  console.log("Total tasks:", total);
}


// ===============================
// 🔹 EVENT BUBBLING
// ===============================

// 👉 Concept: Event Bubbling
// 👉 WHY: Understand event flow (child → parent)
taskList.addEventListener("click", () => {
  console.log("Parent UL clicked");
});


// ===============================
// 🔹 THIS KEYWORD (EXTRA PRACTICE)
// ===============================

const taskManager = {

  tasks: [],

  print() {

    // 👉 Concept: this
    // 👉 WHY: Refers to current object
    console.log(this.tasks);
  }
};

taskManager.print();
//added
