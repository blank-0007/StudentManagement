const $ = (selector) => document.querySelector(selector);

function make(tag, props = {}) {
  return Object.assign(document.createElement(tag), props);
}

/* ==================== Part A: To-do list ==================== */
function initTodo() {
  let tasks = [];
  let filter = "all";
  const list = $("#list");
  const today = new Date().toLocaleDateString("en-CA");
  const tests = {
    all: () => true,
    active: (t) => !t.done,
    done: (t) => t.done,
  };

  function taskItem(task) {
    const li = make("li", { className: `task ${task.priority}` });
    li.dataset.id = task.id;
    li.classList.toggle("done", task.done);
    li.classList.toggle("overdue", !task.done && task.due !== "" && task.due < today);
    // textContent (never innerHTML) keeps user text safe from script injection
    li.append(
      make("input", { type: "checkbox", checked: task.done }),
      make("span", { className: "label", textContent: task.text }),
      make("span", { className: "date", textContent: task.due }),
      make("button", { className: "delete", textContent: "\u00d7", title: "Delete" })
    );
    return li;
  }

  function render() {
    list.replaceChildren(...tasks.filter(tests[filter]).map(taskItem));
    $("#count").textContent = `${tasks.filter(tests.active).length} tasks left`;
    document.querySelectorAll("[data-filter]").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === filter);
    });
  }

  function addTask(event) {
    event.preventDefault();
    const text = $("#text").value.trim();
    if (!text) return;
    tasks.push({
      id: crypto.randomUUID(), text, done: false,
      due: $("#due").value, priority: $("#priority").value,
    });
    event.target.reset();
    render();
  }

  function startEdit(event) {
    if (!event.target.matches(".label")) return;
    const task = tasks.find((t) => t.id === event.target.closest("li").dataset.id);
    const input = make("input", { className: "edit", value: task.text });
    let cancelled = false;
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") cancelled = true;
      if (e.key === "Escape" || e.key === "Enter") input.blur();
    });
    input.addEventListener("blur", () => {
      if (!cancelled && input.value.trim()) task.text = input.value.trim();
      setTimeout(render);
    });
    event.target.replaceWith(input);
    input.focus();
  }
  // Event delegation: ONE click listener for every checkbox and delete button
  list.addEventListener("click", (event) => {
    const id = event.target.closest("li")?.dataset.id;
    if (event.target.matches("input[type=checkbox]")) {
      const task = tasks.find((t) => t.id === id);
      task.done = !task.done;
    } else if (event.target.matches(".delete")) {
      tasks = tasks.filter((t) => t.id !== id);
    } else return;
    render();
  });

  list.addEventListener("dblclick", startEdit);
  $("#form").addEventListener("submit", addTask);
  $("#filters").addEventListener("click", (event) => {
    if (!event.target.dataset.filter) return;
    filter = event.target.dataset.filter;
    render();
  });
  $("#clear").addEventListener("click", () => {
    tasks = tasks.filter(tests.active);
    render();
  });
  render();
}

/* ==================== Part B: Sticky notes ==================== */
function initNotes() {
  const board = $("#board");
  let top = 1, drag = null;
  const random = (min, max) => min + Math.random() * (max - min);
  const clamp = (value, max) => Math.min(Math.max(value, 0), max);

  function addNote() {
    const note = make("div", { className: "note" });
    Object.assign(note.style, {
      left: `${random(0, board.clientWidth - 200)}px`,
      top: `${random(0, board.clientHeight - 170)}px`,
      background: `hsl(${random(0, 360)} 80% 85%)`,
      transform: `rotate(${random(-3, 3)}deg)`,
      zIndex: ++top,
    });
    const body = make("div", {
      className: "body", contentEditable: "true", textContent: "Type here...",
    });
    note.append(make("button", { className: "delete", textContent: "\u00d7" }), body);
    board.append(note);
  }

  board.addEventListener("click", (event) => {
    if (event.target.matches(".delete")) event.target.closest(".note").remove();
  });
  board.addEventListener("mousedown", (event) => {
    const note = event.target.closest(".note");
    if (!note) return;
    note.style.zIndex = ++top; // bring to front
    if (event.target.closest(".body, .delete")) return;
    // remember where inside the note we grabbed it, so it does not jump
    drag = { note, dx: event.clientX - note.offsetLeft, dy: event.clientY - note.offsetTop };
  });
  document.addEventListener("mousemove", (event) => {
    if (!drag) return;
    const { note, dx, dy } = drag;
    note.style.left = `${clamp(event.clientX - dx, board.clientWidth - note.offsetWidth)}px`;
    note.style.top = `${clamp(event.clientY - dy, board.clientHeight - note.offsetHeight)}px`;
  });
  document.addEventListener("mouseup", () => (drag = null));
  $("#new-note").addEventListener("click", addNote);
}

if ($("#list")) initTodo();
if ($("#board")) initNotes();
