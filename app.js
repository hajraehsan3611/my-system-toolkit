
// 1. DATE AND TIME

function updateClock() {
    const now = new Date();

    document.getElementById("date").textContent =
        now.toLocaleDateString();

    document.getElementById("time").textContent =
        now.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);


// 2. SYSTEM INFORMATION

function updateSystem() {
    document.getElementById("screen").textContent =
        window.screen.width + " × " + window.screen.height;

    document.getElementById("internet").textContent =
        navigator.onLine ? "Online" : "Offline";
}

updateSystem();

window.addEventListener("resize", updateSystem);
window.addEventListener("online", updateSystem);
window.addEventListener("offline", updateSystem);


// 3. CALCULATOR

function calculate() {
    const expression =
        document.getElementById("calculation").value.trim();

    const result = document.getElementById("calcResult");

    if (!expression) {
        result.textContent = "Please enter a calculation.";
        return;
    }

    if (!/^[0-9+\-*/().%\s]+$/.test(expression)) {
        result.textContent = "Invalid characters.";
        return;
    }

    try {
        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        result.textContent = Number.isFinite(answer)
            ? "Answer: " + answer
            : "Invalid calculation.";

    } catch {
        result.textContent = "Please check your calculation.";
    }
}


// 4. TEXT CONVERTER

function convertText(type) {
    let text = document.getElementById("textInput").value;

    if (type === "upper") {
        text = text.toUpperCase();
    }

    else if (type === "lower") {
        text = text.toLowerCase();
    }

    else if (type === "title") {
        text = text.toLowerCase().replace(
            /\b\w/g,
            letter => letter.toUpperCase()
        );
    }

    document.getElementById("textResult").textContent =
        text || "Please enter some text.";
}


// 5. WORD COUNTER

function countWords() {
    const text = document.getElementById("countInput").value;

    const words = text.trim()
        ? text.trim().split(/\s+/).length
        : 0;

    document.getElementById("words").textContent = words;

    document.getElementById("characters").textContent =
        text.length;
}


// 6. DAILY TASK MANAGER

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();
    const list = document.getElementById("taskList");

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const empty = list.querySelector(".empty");

    if (empty) {
        empty.remove();
    }

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = task;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Delete";

    checkbox.addEventListener("change", function() {
        li.classList.toggle("done", checkbox.checked);
    });

    removeButton.addEventListener("click", function() {
        li.remove();

        if (list.children.length === 0) {
            const message = document.createElement("li");
            message.className = "empty";
            message.textContent = "Your tasks will appear here.";
            list.appendChild(message);
        }
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(removeButton);

    list.appendChild(li);

    input.value = "";
}
