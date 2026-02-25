let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
displayTasks();
updateStats();



function addTask() {
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let deadline = document.getElementById("deadline").value;

    if (!title || !deadline) {
        alert("Please fill required fields");
        return;
    }

    let task = {
        id: Date.now(),
        title,
        description,
        deadline,
        completed: false
    };

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    sortTasks();
    displayTasks();
    updateStats();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
}

function sortTasks() {
    tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        let div = document.createElement("div");
        let today = new Date();
        let deadlineDate = new Date(task.deadline);

        if (!task.completed && deadlineDate < today) {
            div.className = "task overdue";
        } else {
            div.className = "task";
        }

        div.innerHTML = `
            <strong style="text-decoration: ${task.completed ? 'line-through' : 'none'}">
                ${task.title}
            </strong><br>
            ${task.description}<br>
            Deadline: ${task.deadline}<br>
            Status: 
            <span style="color: ${task.completed ? '#00c896' : '#ffcc00'}">
                ${task.completed ? "Completed" : "Pending"}
            </span><br>
            <button onclick="toggleComplete(${task.id})">Toggle Complete</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;

        taskList.appendChild(div);
    });
}

function toggleComplete(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
    updateStats();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
    updateStats();
}

function updateStats() {
    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;
    let pending = total - completed;

    document.getElementById("total").innerText = total;
    document.getElementById("completed").innerText = completed;
    document.getElementById("pending").innerText = pending;

    let progressPercent = total === 0 ? 0 : (completed / total) * 100;
    document.getElementById("progressBar").style.width = progressPercent + "%";

    let insight = "";

    if (total === 0) {
        insight = "No tasks yet. Start being productive.";
    } else if (completed === total) {
        insight = "Excellent! All tasks completed.";
    } else if (completed / total >= 0.7) {
        insight = "Great progress! Keep going.";
    } else {
        insight = "Focus more. You have pending tasks.";
    }

    document.getElementById("insight").innerText = insight;

    let pendingTasks = tasks.filter(t => !t.completed);

    if (pendingTasks.length > 0) {
        let nextTask = pendingTasks[0]; // because already sorted by deadline
        document.getElementById("recommendation").innerText =
            "Focus on: " + nextTask.title;
    } else {
        document.getElementById("recommendation").innerText =
            "No pending tasks. You're ahead!";
    }
}