
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

// Store tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Save tasks in LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Display Tasks
function displayTasks() {

    pendingTasks.innerHTML = "";
    completedTasks.innerHTML = "";

    let pending = 0;
    let completed = 0;

    tasks.forEach(function(task) {

        const taskDiv = document.createElement("div");

        const taskName = document.createElement("span");
        taskName.innerText = task.text;

        taskDiv.appendChild(taskName);


        // Delete Button
        const deleteBtn = document.createElement("button");

        deleteBtn.innerText = "Delete";
        deleteBtn.style.background = "#dc2626";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item !== task;
            });

            saveTasks();
            displayTasks();

        });

        taskDiv.appendChild(deleteBtn);


        // Completed Task
        if (task.completed) {

            completed++;

            completedTasks.appendChild(taskDiv);

        } else {

            pending++;


            // Edit Button
            const editBtn = document.createElement("button");

            editBtn.innerText = "Edit";

            editBtn.addEventListener("click", function() {

                const updatedTask = prompt(
                    "Edit your task:",
                    task.text
                );

                if (updatedTask !== null && updatedTask.trim() !== "") {

                    task.text = updatedTask.trim();

                    saveTasks();
                    displayTasks();

                }

            });

            taskDiv.appendChild(editBtn);


            // Mark Complete Button
            const completeBtn = document.createElement("button");

            completeBtn.innerText = "Mark Complete";

            completeBtn.addEventListener("click", function() {

                task.completed = true;

                saveTasks();
                displayTasks();

            });

            taskDiv.appendChild(completeBtn);

            pendingTasks.appendChild(taskDiv);

        }

    });


    // Update Task Counts
    pendingCount.innerText = pending + " pending";
    completedCount.innerText = completed + " completed";


    // Empty State Messages
    if (pending === 0) {
        pendingTasks.innerHTML = "<p>No pending tasks!</p>";
    }

    if (completed === 0) {
        completedTasks.innerHTML = "<p>No completed tasks yet!</p>";
    }

}


// Add New Task
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");
        return;

    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";

}


// Add Task Button
addTaskBtn.addEventListener("click", addTask);


// Enter Key
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// Load Saved Tasks
displayTasks();
