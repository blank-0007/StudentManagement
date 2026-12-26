const $ = (id) => document.getElementById(id);
const make = (tag, props) => Object.assign(document.createElement(tag), props);
const KEYS = { tasks: "taskmate:tasks:v1", chat: "taskmate:chat:v1" };

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (error) { console.warn("Could not save:", error); }
}

/* ---------- To-do app ---------- */
let tasks = load(KEYS.tasks);

function render() {
  $("tasks").replaceChildren(...tasks.map((task) => {
    const li = make("li", { className: task.done ? "done" : "" });
    li.dataset.id = task.id;
    li.append(make("input", { type: "checkbox", checked: task.done }),
      make("span", { textContent: task.text }),
      make("button", { className: "delete", textContent: "\u00d7" }));
    return li;
  }));
  $("count").textContent = `${tasks.filter((t) => !t.done).length} tasks left`;
  save(KEYS.tasks, tasks);
}
$("task-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = $("task-text").value.trim();
  if (!text) return;
  tasks.push({ id: crypto.randomUUID(), text, done: false });
  event.target.reset();
  render();
});
$("tasks").addEventListener("click", (event) => {
  const id = event.target.closest("li")?.dataset.id;
  if (event.target.matches("input")) {
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
  } else if (event.target.matches(".delete")) {
    tasks = tasks.filter((t) => t.id !== id);
  } else return;
  render();
});
render();

/* ---------- Chat widget ---------- */
let history = load(KEYS.chat);
let busy = false, controller = null;

function bubble(role, text) {
  $("messages").append(make("div", { className: `msg ${role}`, textContent: text }));
  $("messages").scrollTop = $("messages").scrollHeight;
}
function remember(role, text) {
  history.push({ role, text });
  save(KEYS.chat, history);
  bubble(role, text);
}
function setBusy(value) {
  busy = value;
  $("send").disabled = value;
  $("typing").hidden = !value;
}
async function ask(message) {
  if (busy || !message) return;
  remember("user", message);
  $("chat-input").value = "";
  setBusy(true);
  controller = new AbortController();
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json" },
      // Own-design task: the current task list is sent with the question
      body: JSON.stringify({ message, tasks: tasks.map(({ text, done }) => ({ text, done })) }),
    });
    const data = await response.json();
    if (!response.ok || !data.reply) throw new Error();
    remember("ai", data.reply);
  } catch (error) {
    if (error.name !== "AbortError") bubble("error", "Sorry, I could not reply. Please try again.");
  } finally {
    setBusy(false);
  }
}
history.forEach(({ role, text }) => bubble(role, text));

$("chat-toggle").addEventListener("click", () => {
  $("chat").hidden = !$("chat").hidden;
  $("chat-toggle").setAttribute("aria-expanded", String(!$("chat").hidden));
});
$("chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  ask($("chat-input").value.trim());
});
$("quick").addEventListener("click", (event) => {
  if (event.target.matches("button")) ask(event.target.textContent);
});
$("clear-chat").addEventListener("click", () => {
  controller?.abort();
  history = [];
  save(KEYS.chat, history);
  $("messages").replaceChildren();
});
