let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    document.getElementById("todo").innerHTML = "";
    document.getElementById("progress").innerHTML = "";
    document.getElementById("done").innerHTML = "";

    tasks.forEach(task => {

        const taskElement = document.createElement("div");

        taskElement.classList.add("task");
        taskElement.draggable = true;
        taskElement.dataset.id = task.id;

        taskElement.innerHTML = `
            <span>${task.text}</span>
            <button class="delete-btn"
                onclick="deleteTask(${task.id})">
                X
            </button>
        `;

        taskElement.addEventListener("dragstart", dragStart);

        document
            .getElementById(task.status)
            .appendChild(taskElement);
    });

    saveTasks();
}

function addTask() {

    const input = document.getElementById("taskInput");

    if(input.value.trim() === "") return;

    tasks.push({
        id: Date.now(),
        text: input.value,
        status: "todo"
    });

    input.value = "";

    renderTasks();
}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}

let draggedTask = null;

function dragStart() {
    draggedTask = this.dataset.id;
}

document.querySelectorAll(".task-list").forEach(column => {

    column.addEventListener("dragover", e => {
        e.preventDefault();
    });

    column.addEventListener("drop", function() {

        const task = tasks.find(
            t => t.id == draggedTask
        );

        task.status = this.id;

        renderTasks();
    });
});

renderTasks();