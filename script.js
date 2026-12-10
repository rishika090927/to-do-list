
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addBtn = document.querySelector(".add-btn");

// Add task
function addTask() {

    const task = inputBox.value.trim();

    // Check empty input
    if (task === "") {
        alert("Please write something!");
        return;
    }

    // Create list item
    const li = document.createElement("li");
    li.classList.add("todo-item");

    // Create task text
    const taskText = document.createElement("span");
    taskText.textContent = task;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "×";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.setAttribute("aria-label", "Delete task");

    // Add elements to list item
    li.appendChild(taskText);
    li.appendChild(deleteBtn);

    // Add task to list
    listContainer.appendChild(li);

    // Save tasks
    saveData();

    // Clear input
    inputBox.value = "";
    inputBox.focus();
}

// Add button click event
addBtn.addEventListener("click", addTask);

// Add task using Enter key
inputBox.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Complete or delete tasks
listContainer.addEventListener("click", function(e) {

    // Delete task
    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
        saveData();
    }

    // Mark task completed
    else if (e.target.closest(".todo-item")) {
        const li = e.target.closest(".todo-item");
        li.classList.toggle("completed");
        saveData();
    }
});

// Save tasks in Local Storage
function saveData() {
    localStorage.setItem("tasks", listContainer.innerHTML);
}

// Display saved tasks
function showTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        listContainer.innerHTML = savedTasks;
    }
}

// Load saved tasks when page opens
showTasks();
