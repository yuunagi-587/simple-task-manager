document.addEventListener("DOMContentLoaded", function onDomReady() {
    var addTaskButton = document.getElementById("addTaskButton");
    var taskInput = document.getElementById("taskInput");
    var taskList = document.getElementById("taskList");

    function addTask() {
        if (!taskInput) {
            return;
        }

        var rawText = taskInput.value;
        var taskText = typeof rawText === "string" ? rawText.trim() : "";
        if (taskText.length === 0) {
            // 空入力は無視
            return;
        }

        var listItem = document.createElement("li");
        listItem.className = "task-item";

        var textSpan = document.createElement("span");
        textSpan.className = "task-text";
        textSpan.textContent = taskText;
        listItem.appendChild(textSpan);

        if (taskList) {
            taskList.appendChild(listItem);
        }

        taskInput.value = "";
        taskInput.focus();
    }

    if (addTaskButton) {
        addTaskButton.addEventListener("click", addTask);
    }
});


