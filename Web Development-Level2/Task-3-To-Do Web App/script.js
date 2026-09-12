const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");




let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];




function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}




function formatDate(dateString) {

    const date = new Date(dateString);

    return date.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    });
}




function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }


    const newTask = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString(),
        completedAt: null
    };


    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    renderTasks();

    taskInput.focus();
}




function toggleTask(taskId) {

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return;
    }


    task.completed = !task.completed;


    if (task.completed) {
        task.completedAt = new Date().toISOString();
    } else {
        task.completedAt = null;
    }


    saveTasks();

    renderTasks();
}




function deleteTask(taskId) {

    tasks = tasks.filter(task => task.id !== taskId);

    saveTasks();

    renderTasks();
}




function editTask(taskId) {

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return;
    }


    const taskItem = document.querySelector(
        `[data-id="${taskId}"]`
    );


    const taskInfo = taskItem.querySelector(".task-info");


    taskInfo.innerHTML = `
        <input
            type="text"
            class="edit-input"
            value="${escapeHtml(task.text)}"
            maxlength="100"
        >
    `;


    const editInput = taskInfo.querySelector(".edit-input");

    editInput.focus();

    editInput.select();


    const actions = taskItem.querySelector(".task-actions");

    actions.innerHTML = `
        <button class="task-btn save-btn">
            Save
        </button>

        <button class="task-btn cancel-btn">
            Cancel
        </button>
    `;


    actions.querySelector(".save-btn").addEventListener(
        "click",
        () => saveEditedTask(taskId, editInput.value)
    );


    actions.querySelector(".cancel-btn").addEventListener(
        "click",
        renderTasks
    );


    editInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            saveEditedTask(taskId, editInput.value);
        }

        if (event.key === "Escape") {
            renderTasks();
        }

    });

}




function saveEditedTask(taskId, newText) {

    const cleanText = newText.trim();

    if (cleanText === "") {
        alert("Task cannot be empty.");
        return;
    }


    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return;
    }


    task.text = cleanText;

    saveTasks();

    renderTasks();
}




function escapeHtml(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}




function createTaskElement(task) {

    const taskItem = document.createElement("div");

    taskItem.className = "task-item";

    if (task.completed) {
        taskItem.classList.add("completed");
    }

    taskItem.dataset.id = task.id;


    const taskContent = document.createElement("div");

    taskContent.className = "task-content";


  

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.className = "task-checkbox";

    checkbox.checked = task.completed;


    checkbox.addEventListener(
        "change",
        () => toggleTask(task.id)
    );


   

    const taskInfo = document.createElement("div");

    taskInfo.className = "task-info";


    const taskText = document.createElement("p");

    taskText.className = "task-text";

    taskText.textContent = task.text;


    const taskTime = document.createElement("small");

    taskTime.className = "task-time";


    if (task.completed && task.completedAt) {

        taskTime.textContent =
            `Added: ${formatDate(task.createdAt)} • Completed: ${formatDate(task.completedAt)}`;

    } else {

        taskTime.textContent =
            `Added: ${formatDate(task.createdAt)}`;

    }


    taskInfo.appendChild(taskText);

    taskInfo.appendChild(taskTime);


    taskContent.appendChild(checkbox);

    taskContent.appendChild(taskInfo);


  

    const taskActions = document.createElement("div");

    taskActions.className = "task-actions";


    const editButton = document.createElement("button");

    editButton.className = "task-btn edit-btn";

    editButton.textContent = "Edit";


    editButton.addEventListener(
        "click",
        () => editTask(task.id)
    );


    const deleteButton = document.createElement("button");

    deleteButton.className = "task-btn delete-btn";

    deleteButton.textContent = "Delete";


    deleteButton.addEventListener(
        "click",
        () => deleteTask(task.id)
    );


    taskActions.appendChild(editButton);

    taskActions.appendChild(deleteButton);


    taskItem.appendChild(taskContent);

    taskItem.appendChild(taskActions);


    return taskItem;
}




function renderTasks() {

    pendingTasks.innerHTML = "";

    completedTasks.innerHTML = "";


    const pending = tasks.filter(
        task => !task.completed
    );

    const completed = tasks.filter(
        task => task.completed
    );


    

    pendingCount.textContent =
        `${pending.length} pending`;

    completedCount.textContent =
        `${completed.length} completed`;


   

    if (pending.length === 0) {

        pendingTasks.innerHTML = `
            <div class="empty-message">
                🎉 No pending tasks. You're all caught up!
            </div>
        `;

    } else {

        pending.forEach(task => {

            pendingTasks.appendChild(
                createTaskElement(task)
            );

        });

    }




    if (completed.length === 0) {

        completedTasks.innerHTML = `
            <div class="empty-message">
                Complete a task and it will appear here.
            </div>
        `;

    } else {

        completed.forEach(task => {

            completedTasks.appendChild(
                createTaskElement(task)
            );

        });

    }

}




addTaskBtn.addEventListener(
    "click",
    addTask
);




taskInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {
            addTask();
        }

    }
);




renderTasks();