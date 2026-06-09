function openPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function goHome() {
    openPage('home');
}

/* TO-DO */
function addTask() {
    const text = taskInput.value;
    if (!text) return;

    const row = document.createElement('tr');

    row.innerHTML = `
        <td><input type="checkbox" onchange="toggleTask(this)"></td>
        <td class="task-text">${text}</td>
        <td><button onclick="this.parentElement.parentElement.remove()">❌</button></td>
    `;

    document.querySelector('#taskTable tbody').appendChild(row);
    taskInput.value = '';
}

function toggleTask(box) {
    const text = box.parentElement.nextElementSibling;
    text.classList.toggle('task-done');
}

/* NOTES */
function saveNote() {
    if (!noteInput.value) return;

    const div = document.createElement('div');
    div.className = 'note';
    div.innerHTML = `
        <p>${noteInput.value}</p>
        <button onclick="this.parentElement.remove()">Delete</button>
    `;
    notesArea.appendChild(div);
    noteInput.value = '';
}

/* TIMER */
let timer;
function startTimer() {
    clearInterval(timer);

    let total =
        parseInt(tMin.value || 0) * 60 +
        parseInt(tSec.value || 0);

    timer = setInterval(() => {
        if (total <= 0) {
            clearInterval(timer);
            alert("⏰ Focus time over!");
            return;
        }
        total--;
        const m = String(Math.floor(total/60)).padStart(2,'0');
        const s = String(total%60).padStart(2,'0');
        timerDisplay.textContent = `${m}:${s}`;
    },1000);
}

/* REMINDER */
function setReminder() {
    const text = remText.value;
    const time = new Date(remTime.value).getTime();
    const now = Date.now();

    if (time > now && text) {
        setTimeout(() => alert("🔔 " + text), time - now);
        alert("Reminder set!");
    }
}
