// SELECT ELEMENTS
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const themeToggle = document.getElementById("themeToggle");

// CREATE TASK COUNTER
const taskCounter = document.createElement("p");
taskCounter.classList.add("task-counter");

// CREATE CLEAR ALL BUTTON
const clearAllBtn = document.createElement("button");
clearAllBtn.innerText = "Clear All";
clearAllBtn.classList.add("clear-btn");

// ADD THEM TO PAGE
document.querySelector(".container").appendChild(taskCounter);
document.querySelector(".container").appendChild(clearAllBtn);

// LOAD TASKS ON PAGE LOAD
document.addEventListener("DOMContentLoaded", loadTasks);

// ADD TASK BUTTON
addTaskBtn.addEventListener("click", addTask);

// ENTER KEY SUPPORT
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// DARK MODE TOGGLE
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    // CHANGE ICON
    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("dark")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
    else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }

});

// CLEAR ALL TASKS
clearAllBtn.addEventListener("click", () => {

    taskList.innerHTML = "";

    localStorage.removeItem("tasks");

    updateTaskCounter();

});

// FUNCTION TO ADD TASK
function addTask() {

    const taskText = taskInput.value.trim();

    // PREVENT EMPTY TASK
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // TASK OBJECT
    const task = {
        text: taskText,
        completed: false
    };

    // CREATE TASK
    createTaskElement(task);

    // SAVE TO LOCAL STORAGE
    saveTask(task);

    // CLEAR INPUT
    taskInput.value = "";

    // UPDATE COUNTER
    updateTaskCounter();
}

// CREATE TASK ELEMENT
function createTaskElement(task) {

    // CREATE LI
    const li = document.createElement("li");
    li.classList.add("task");

    // IF COMPLETED
    if (task.completed) {
        li.classList.add("completed");
    }

    // TASK TEXT
    const span = document.createElement("span");
    span.innerText = task.text;

    // MARK COMPLETE
    span.addEventListener("click", () => {

        li.classList.toggle("completed");

        updateLocalStorage();

    });

    // BUTTON CONTAINER
    const buttonDiv = document.createElement("div");

    // EDIT BUTTON
    const editBtn = document.createElement("button");

    editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';

    editBtn.classList.add("edit-btn");

    // EDIT TASK
    editBtn.addEventListener("click", () => {

        const updatedText = prompt("Edit your task:", span.innerText);

        if (updatedText !== null && updatedText.trim() !== "") {

            span.innerText = updatedText;

            updateLocalStorage();

        }

    });

    // DELETE BUTTON
    const deleteBtn = document.createElement("button");

    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

    deleteBtn.classList.add("delete-btn");

    // DELETE TASK
    deleteBtn.addEventListener("click", () => {

        li.remove();

        updateLocalStorage();

        updateTaskCounter();

    });

    // APPEND BUTTONS
    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);

    // APPEND ELEMENTS
    li.appendChild(span);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);

    updateTaskCounter();
}

// SAVE TASK
function saveTask(task) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// LOAD TASKS
function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTaskElement(task);
    });

    updateTaskCounter();
}

// UPDATE LOCAL STORAGE
function updateLocalStorage() {

    const tasks = [];

    document.querySelectorAll(".task").forEach(taskEl => {

        tasks.push({
            text: taskEl.querySelector("span").innerText,
            completed: taskEl.classList.contains("completed")
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// UPDATE TASK COUNTER
function updateTaskCounter() {

    const totalTasks = document.querySelectorAll(".task").length;

    taskCounter.innerText = `Total Tasks: ${totalTasks}`;

}