const KEYS = {
  todo: "todo-app:v1", board: "quiz:leaderboard:v1", player: "quiz:player:v1",
  expenses: "expense-app:v1", saved: "weather-app:saved:v1",
};
const el = (id) => document.getElementById(id);
const create = (tag, props) => Object.assign(document.createElement(tag), props);
/* ---------- Storage helpers ---------- */
function load(key, fallback = []) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(fallback) && !Array.isArray(value)) return fallback;
    return value ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Could not save:", error);
  }
}
// Read by the Experiment 6 quiz script, which loads after this file
window.Store = {
  loadBoard: () => load(KEYS.board),
  saveBoard: (rows) => save(KEYS.board, rows),
  loadName: () => load(KEYS.player, ""),
  saveName: (name) => save(KEYS.player, name), // name includes the chosen emoji
};
el("reset-board").addEventListener("click", () => {
  if (!confirm("Delete all saved scores?")) return;
  localStorage.removeItem(KEYS.board);
  location.reload();
});
/* ---------- Theme ---------- */
el("theme-btn").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("lab:theme:v1", root.dataset.theme); } catch (e) { console.warn(e); }
});
/* ---------- To-do list ---------- */
let tasks = load(KEYS.todo);
let filter = "all";
const tests = { all: () => true, active: (t) => !t.done, done: (t) => t.done };
function listItem(id, text, extra = []) {
  const li = create("li", {});
  li.dataset.id = id;
  li.append(...extra, create("span", { textContent: text }),
    create("button", { className: "delete", textContent: "\u00d7" }));
  return li;
}
function renderTodos() {
  el("todo-list").replaceChildren(...tasks.filter(tests[filter]).map((t) => {
    const li = listItem(t.id, t.text, [create("input", { type: "checkbox", checked: t.done })]);
    li.classList.toggle("done", t.done);
    return li;
  }));
  el("todo-count").textContent = `${tasks.filter(tests.active).length} tasks left`;
  document.querySelectorAll("[data-filter]").forEach((b) =>
    b.classList.toggle("active", b.dataset.filter === filter));
  save(KEYS.todo, tasks); // one save, at the end of render
}
el("todo-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = el("todo-text").value.trim();
  if (!text) return;
  tasks.push({ id: crypto.randomUUID(), text, done: false });
  event.target.reset();
  renderTodos();
});
el("todo-list").addEventListener("click", (event) => {
  const id = event.target.closest("li")?.dataset.id;
  if (event.target.matches("input[type=checkbox]")) {
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
  } else if (event.target.matches(".delete")) {
    tasks = tasks.filter((t) => t.id !== id);
  } else return;
  renderTodos();
});
el("filters").addEventListener("click", (event) => {
  if (!event.target.dataset.filter) return;
  filter = event.target.dataset.filter;
  renderTodos();
});
el("todo-clear").addEventListener("click", () => {
  tasks = tasks.filter(tests.active);
  renderTodos();
});
// Fires only in the OTHER open tabs of this site
window.addEventListener("storage", (event) => {
  if (event.key !== KEYS.todo) return;
  tasks = load(KEYS.todo);
  renderTodos();
});
renderTodos();
/* ---------- Weather with a 10-minute cache ---------- */
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
async function fetchWeather(city) {
  const geo = await getJSON("https://geocoding-api.open-meteo.com/v1/search?count=1&name="
    + encodeURIComponent(city));
  if (!geo.results?.length) throw new Error("City not found. Check the spelling.");
  const { name, latitude, longitude } = geo.results[0];
  const { current } = await getJSON("https://api.open-meteo.com/v1/forecast?current=temperature_2m"
    + `&latitude=${latitude}&longitude=${longitude}`);
  return { name, temp: current.temperature_2m, time: Date.now() };
}
el("saved").textContent = load(KEYS.saved, 0);
el("weather-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = el("city").value.trim().toLowerCase();
  if (!city) return;
  const key = `weather-app:v1:${city}`;
  let data = load(key, null);
  const fresh = data && Date.now() - data.time < 10 * 60 * 1000;
  el("weather-result").textContent = "Loading...";
  try {
    if (fresh) {
      save(KEYS.saved, load(KEYS.saved, 0) + 2); // geocoding + forecast
      el("saved").textContent = load(KEYS.saved, 0);
    } else {
      data = await fetchWeather(city);
      save(key, data);
    }
    el("weather-result").textContent = `${data.name}: ${data.temp}\u00b0C${fresh ? " (cached)" : ""}`;
  } catch (error) {
    el("weather-result").textContent =
      error instanceof TypeError ? "No internet connection." : error.message;
  }
});
/* ---------- Expense tracker with export / import ---------- */
let expenses = load(KEYS.expenses);
const isExpense = (e) => e && typeof e.id === "string" && typeof e.item === "string"
  && Number.isFinite(e.amount) && typeof e.date === "string";
function renderExpenses() {
  el("expense-list").replaceChildren(...expenses.map((e) =>
    listItem(e.id, `${e.date}  ${e.item}  Rs ${e.amount.toFixed(2)}`)));
  el("total").textContent = `Rs ${expenses.reduce((sum, e) => sum + e.amount, 0).toFixed(2)}`;
  save(KEYS.expenses, expenses);
}
el("expense-form").addEventListener("submit", (event) => {
  event.preventDefault();
  expenses.push({ id: crypto.randomUUID(), item: el("item").value.trim(),
    amount: Number(el("amount").value), date: el("date").value });
  event.target.reset();
  renderExpenses();
});
el("expense-list").addEventListener("click", (event) => {
  if (!event.target.matches(".delete")) return;
  expenses = expenses.filter((e) => e.id !== event.target.closest("li").dataset.id);
  renderExpenses();
});
el("export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(expenses, null, 2)], { type: "application/json" });
  const link = create("a", { href: URL.createObjectURL(blob), download: "expenses.json" });
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href));
});
el("import").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data) || !data.every(isExpense)) throw new Error();
      expenses = data;
      renderExpenses();
    } catch {
      alert("That file is not a valid expenses export.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
});
renderExpenses();
