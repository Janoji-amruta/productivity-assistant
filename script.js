/* =========================
   PAGE NAVIGATION
========================= */

function openPage(id) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
}

function goHome() {
    openPage('home');
}


/* =========================
   TO-DO LIST
========================= */

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const text = taskInput.value.trim();
    if (text === "") return;

    addTaskRow(text);
    taskInput.value = "";
}

function addTaskRow(text) {
    const taskTableBody = document.querySelector("#taskTable tbody");

    const row = document.createElement("tr");

    const checkCell = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkCell.appendChild(checkbox);

    const textCell = document.createElement("td");
    textCell.textContent = text;

    checkbox.addEventListener("change", function () {
        textCell.classList.toggle("task-done");
    });

    const deleteCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.addEventListener("click", function () {
        row.remove();
    });

    deleteCell.appendChild(deleteBtn);

    row.appendChild(checkCell);
    row.appendChild(textCell);
    row.appendChild(deleteCell);

    taskTableBody.appendChild(row);
}


/* =========================
   NOTES
========================= */

function saveNote() {
    const noteInput = document.getElementById("noteInput");
    const notesArea = document.getElementById("notesArea");

    const text = noteInput.value.trim();
    if (text === "") return;

    const div = document.createElement("div");
    div.className = "note";

    const p = document.createElement("p");
    p.textContent = text;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.addEventListener("click", function () {
        div.remove();
    });

    div.appendChild(p);
    div.appendChild(btn);

    notesArea.appendChild(div);
    noteInput.value = "";
}


/* =========================
   TIMER
========================= */

let timer;

function startTimer() {
    clearInterval(timer);

    const tMin = parseInt(document.getElementById("tMin").value) || 0;
    const tSec = parseInt(document.getElementById("tSec").value) || 0;
    const timerDisplay = document.getElementById("timerDisplay");

    let total = tMin * 60 + tSec;
    if (total <= 0) return;

    timerDisplay.textContent = formatTime(total);

    timer = setInterval(() => {
        total--;

        if (total < 0) {
            clearInterval(timer);
            alert("⏰ Focus time over!");
            return;
        }

        timerDisplay.textContent = formatTime(total);
    }, 1000);
}

function formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
}


/* =========================
   REMINDER
========================= */

function setReminder() {
    const text = document.getElementById("remText").value.trim();
    const timeValue = document.getElementById("remTime").value;

    if (!text || !timeValue) return;

    const targetTime = new Date(timeValue).getTime();
    const now = Date.now();

    if (targetTime <= now) {
        alert("Please select a future time.");
        return;
    }

    setTimeout(() => {
        alert("🔔 " + text);
    }, targetTime - now);

    alert("Reminder set!");
}


/* =========================
   CHATBOT
========================= */

function openChat() {
    openPage("chat");
}

function sendMessage() {
    const input = document.getElementById("chatInput");
    const message = input.value.trim().toLowerCase();
    if (message === "") return;

    addMessage("You", message);

    const reply = processChatCommand(message);
    addMessage("Bot", reply);

    input.value = "";
}

function addMessage(sender, text) {
    const chatBox = document.getElementById("chatBox");

    const msgDiv = document.createElement("div");
    msgDiv.className = sender === "You" ? "user-msg" : "bot-msg";
    msgDiv.textContent = sender + ": " + text;

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}


/* =========================
   CHAT COMMAND PROCESSOR
========================= */

function processChatCommand(message) {

    /* ADD TASK */
    if (message.startsWith("add task ")) {
        const taskText = message.replace("add task ", "").trim();
        if (taskText !== "") {
            addTaskRow(taskText);
            openPage("todo");
            return "Task added successfully.";
        }
    }

    if (message.startsWith("add ")) {
        const taskText = message.replace("add ", "").trim();
        if (taskText !== "") {
            addTaskRow(taskText);
            openPage("todo");
            return "Task added successfully.";
        }
    }

    /* START TIMER */
    if (message.startsWith("start timer ")) {
        const parts = message.replace("start timer ", "").split(" ");
        let minutes = parseInt(parts[0]) || 0;
        let seconds = parseInt(parts[1]) || 0;

        if (minutes === 0 && seconds === 0)
            return "Specify time like: start timer 2 30";

        document.getElementById("tMin").value = minutes;
        document.getElementById("tSec").value = seconds;

        openPage("timer");
        startTimer();

        return `Timer started for ${minutes} minute(s) ${seconds} second(s).`;
    }

    /* REMINDER */
    if (message.startsWith("remind me to ")) {
        const reminderText = message.replace("remind me to ", "").trim();
        if (reminderText === "")
            return "Specify reminder text.";

        const now = new Date();
        now.setMinutes(now.getMinutes() + 1);

        document.getElementById("remText").value = reminderText;
        document.getElementById("remTime").value = now.toISOString().slice(0,16);

        openPage("reminder");
        setReminder();

        return "Reminder set for 1 minute from now.";
    }

    /* BASIC RESPONSES */
    if (message.includes("hello") || message.includes("hi"))
        return "Hello. How can I assist you?";

    if (message.includes("time"))
        return "Current time is " + new Date().toLocaleTimeString();

    if (message.includes("note"))
        return "Use the Notes section to save notes.";

    return "Examples:\n- add task finish project\n- start timer 2 30\n- remind me to study";
}
