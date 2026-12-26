/* ---------- Data ---------- */
const q = (text, options, answer) => ({ text, options, answer });
const questions = [
  q("Which CSS property sets the space inside a border?", ["margin", "padding", "gap", "outline"], 1),
  q("What does HTML stand for?", ["HyperText Markup Language", "High Transfer Markup Language",
    "Hyperlink Text Management Language", "Home Tool Markup Language"], 0),
  q("Which tag links an external JavaScript file?", ["<link>", "<js>", "<script>", "<code>"], 2),
  q("Which keyword declares a constant?", ["var", "let", "static", "const"], 3),
  q("Which display value enables Flexbox?", ["block", "flex", "inline", "table"], 1),
  q("Which method converts an object to JSON text?", ["JSON.parse", "JSON.text",
    "JSON.stringify", "JSON.object"], 2),
  q("Which HTTP status means Not Found?", ["404", "200", "301", "500"], 0),
  q("Which event fires when a form is sent?", ["click", "input", "load", "submit"], 3),
];
const emojiData = {
  Faces: { "\u{1F600}": "grin", "\u{1F602}": "laugh", "\u{1F60E}": "cool", "\u{1F913}": "nerd",
           "\u{1F609}": "wink", "\u{1F60D}": "love", "\u{1F914}": "thinking", "\u{1F634}": "sleep" },
  Animals: { "\u{1F436}": "dog", "\u{1F431}": "cat", "\u{1F42F}": "tiger", "\u{1F981}": "lion",
             "\u{1F43C}": "panda", "\u{1F98A}": "fox", "\u{1F438}": "frog", "\u{1F435}": "monkey" },
  Food: { "\u{1F355}": "pizza", "\u{1F354}": "burger", "\u{1F34E}": "apple", "\u{1F34C}": "banana",
          "\u{1F369}": "donut", "\u{1F370}": "cake", "\u{1F35F}": "fries", "\u{1F353}": "strawberry" },
};
// Experiment 11 supplies window.Store to make these persistent
const Store = window.Store || { loadBoard: () => [], saveBoard() {}, loadName: () => "", saveName() {} };

/* ---------- State and logic ---------- */
let index, score, streak, timeLeft, limit, locked, timerId, nextId;
let board = Store.loadBoard();

function pointsFor(correct) {
  if (!correct) { streak = 0; return 0; }
  streak++;
  return (10 + timeLeft) * (streak > 3 ? 2 : 1);
}
function addScore(name) {
  board.forEach((row) => (row.me = false));
  board.push({ name, score, me: true });
  board = board.sort((a, b) => b.score - a.score).slice(0, 5);
  Store.saveBoard(board);
}

/* ---------- Display ---------- */
const $ = (id) => document.getElementById(id);
const make = (tag, props) => Object.assign(document.createElement(tag), props);

function show(screen) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("hidden", s.id !== screen));
}
function drawTimer() {
  $("time").textContent = timeLeft;
  $("bar").style.width = `${(timeLeft / limit) * 100}%`;
}
function drawScore() {
  $("score").textContent = score;
  $("streak").textContent = streak >= 3 ? `Streak ${streak}: double points!` : "";
}
function drawQuestion() {
  const { text, options } = questions[index];
  $("number").textContent = `Q${index + 1}/${questions.length}`;
  $("question").textContent = text;
  $("options").replaceChildren(...options.map((option, i) =>
    make("button", { textContent: `${i + 1}. ${option}`, value: i })));
  drawScore();
  drawTimer();
}
function drawBoard() {
  const medals = ["\u{1F947}", "\u{1F948}", "\u{1F949}"];
  $("board").replaceChildren(...board.map((row, i) => {
    const li = make("li", { className: row.me ? "me" : "" });
    li.append(make("span", { textContent: `${medals[i] || i + 1 + "."} ${row.name}` }),
              make("b", { textContent: row.score }));
    return li;
  }));
}
function feedback(correct) {
  navigator.vibrate?.(correct ? 80 : [80, 60, 80]);
  const audio = new AudioContext();
  const tone = audio.createOscillator();
  tone.frequency.value = correct ? 880 : 220;
  tone.connect(audio.destination);
  tone.onended = () => audio.close();
  tone.start();
  tone.stop(audio.currentTime + 0.15);
}

/* ---------- Quiz flow ---------- */
function startTimer() {
  clearInterval(timerId); // only one timer at a time
  timeLeft = limit;
  timerId = setInterval(() => {
    timeLeft--;
    drawTimer();
    if (timeLeft <= 0) answer(-1);
  }, 1000);
}
function loadQuestion() {
  locked = false;
  startTimer();
  drawQuestion();
}
function answer(choice) {
  if (locked) return;
  locked = true;
  clearInterval(timerId);
  const right = questions[index].answer;
  const correct = choice === right;
  score += pointsFor(correct);
  const buttons = $("options").children;
  if (choice >= 0) buttons[choice].classList.add(correct ? "correct" : "wrong");
  buttons[right].classList.add("correct");
  feedback(correct);
  drawScore();
  nextId = setTimeout(next, 1000);
}
function next() {
  if (++index < questions.length) return loadQuestion();
  $("final").textContent = score;
  $("save-btn").disabled = false;
  $("name").value = Store.loadName();
  drawBoard();
  show("result");
}
function start() {
  clearTimeout(nextId);
  index = score = streak = 0;
  limit = Number($("difficulty").value);
  show("quiz");
  loadQuestion();
}

/* ---------- Emoji picker ---------- */
let category = "Faces";
function drawPicker() {
  const term = $("search").value.trim().toLowerCase();
  $("tabs").replaceChildren(...Object.keys(emojiData).map((name) =>
    make("button", { type: "button", textContent: name, className: name === category ? "active" : "" })));
  $("emojis").replaceChildren(...Object.entries(emojiData[category])
    .filter(([, name]) => name.includes(term))
    .map(([emoji, name]) => make("button", { type: "button", textContent: emoji, title: name })));
}
const closePanel = () => $("panel").classList.add("hidden");

/* ---------- Events ---------- */
$("start-btn").addEventListener("click", start);
$("again").addEventListener("click", () => show("start"));
$("options").addEventListener("click", (e) => {
  if (e.target.matches("button")) answer(Number(e.target.value));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePanel();
  const playing = !$("quiz").classList.contains("hidden");
  if (playing && ["1", "2", "3", "4"].includes(e.key)) answer(e.key - 1);
});
document.addEventListener("click", (e) => {
  if (!e.composedPath().includes($("picker"))) closePanel();
});
$("emoji-btn").addEventListener("click", () => {
  $("panel").classList.toggle("hidden");
  drawPicker();
});
$("search").addEventListener("input", drawPicker);
$("tabs").addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;
  category = e.target.textContent;
  drawPicker();
});
$("emojis").addEventListener("click", (e) => {
  if (e.target.matches("button")) $("name").value += e.target.textContent;
});
$("save-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("name").value.trim();
  if (!name || $("save-btn").disabled) return;
  addScore(name);
  Store.saveName(name);
  $("save-btn").disabled = true;
  drawBoard();
});
