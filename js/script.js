// ================= GREETING =================
let userName = localStorage.getItem("username") || "";

function saveName() {
  let input = document.getElementById("nameInput").value.trim();

  if (input === "") return;

  localStorage.setItem("username", input);
  userName = input;
  updateGreeting();
}

function updateGreeting() {
  const now = new Date();
  const hours = now.getHours();

  let greeting = "";
  if (hours < 12) greeting = "Good Morning";
  else if (hours < 18) greeting = "Good Afternoon";
  else greeting = "Good Evening";

  let displayName = userName ? userName : "Guest";

  document.getElementById("greeting").innerText =
    `${greeting}, ${displayName}`;

  document.getElementById("date").innerText =
    now.toLocaleString();
}

setInterval(updateGreeting, 1000);
updateGreeting();


// ================= TIMER =================
let timeLeft = parseInt(localStorage.getItem("timeLeft")) || 1500;
let timer = null;

function updateTimer() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;

  document.getElementById("time").innerText =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

  localStorage.setItem("timeLeft", timeLeft);
}

function startTimer() {
  if (timer) return;

  timer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimer();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  stopTimer();
  timeLeft = 1500;
  updateTimer();
}


// ================= TODO LIST =================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span>${task.text}</span>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    list.appendChild(li);
  });
}

function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") return;

  tasks.push({ text });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}


// ================= QUICK LINKS =================
let links = JSON.parse(localStorage.getItem("links")) || [];

function renderLinks() {
  const container = document.getElementById("linkList");
  container.innerHTML = "";

  links.forEach((link, index) => {
    let div = document.createElement("div");

    div.innerHTML = `
      <a href="${link}" target="_blank">${link}</a>
      <button onclick="deleteLink(${index})">❌</button>
    `;

    container.appendChild(div);
  });
}

function addLink() {
  let input = document.getElementById("linkInput");
  let url = input.value.trim();

  if (url === "") return;

  links.push(url);
  localStorage.setItem("links", JSON.stringify(links));

  input.value = "";
  renderLinks();
}

function deleteLink(index) {
  links.splice(index, 1);
  localStorage.setItem("links", JSON.stringify(links));
  renderLinks();
}


// ================= INIT =================
updateTimer();
renderTasks();
renderLinks();

// isi otomatis nama di input
document.getElementById("nameInput").value = userName;