// Reference elements
const tasksList = document.getElementById("tasks-list");
const newTaskInput = document.getElementById("new-task-input");
const addTaskButton = document.getElementById("add-task-button");
const taskFileInput = document.getElementById("task-file-input");

// Add a single task to the list
function addTask(text) {
    if (!text.trim()) return;

    const taskItem = document.createElement("div");
    taskItem.className = "task-item flex justify-between items-center p-2 bg-[--panel-light] rounded cursor-pointer";
    taskItem.textContent = text;

    // Click → complete task and gain points
    taskItem.addEventListener("click", () => {
        taskItem.remove();
        updateStats(10); // +10 points per task completed
    });

    tasksList.appendChild(taskItem);
}

// Add task from the input box
addTaskButton.addEventListener("click", () => {
    addTask(newTaskInput.value);
    newTaskInput.value = "";
});

// Support pressing Enter to add tasks
newTaskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask(newTaskInput.value);
        newTaskInput.value = "";
    }
});

// Upload tasks from .txt file
taskFileInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const lines = e.target.result.split("\n");
        lines.forEach(line => addTask(line.trim()));
    };
    reader.readAsText(file);
});
