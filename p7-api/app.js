const $ = (id) => document.getElementById(id);
const POKE = "https://pokeapi.co/api/v2/pokemon";
const typeColours = {
  normal: "#a8a77a", fire: "#ee8130", water: "#6390f0", electric: "#e0b400",
  grass: "#5ca935", ice: "#5fb8b6", fighting: "#c22e28", poison: "#a33ea1",
  ground: "#c9a042", flying: "#8b73d6", psychic: "#f95587", bug: "#8b9a12",
  rock: "#b6a136", ghost: "#735797", dragon: "#6f35fc", dark: "#705746",
  steel: "#8d8da8", fairy: "#d685ad",
};

async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

function make(tag, props = {}, children = []) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
}

const spinner = () => make("div", { className: "spinner" });
const errorBox = (message) => make("p", { className: "error", textContent: message });
const artwork = (p) => p.sprites.other["official-artwork"].front_default || "";

/* ==================== Part A: Pokemon ==================== */
function statRow({ stat, base_stat }) {
  const fill = make("div");
  fill.style.width = `${(base_stat / 255) * 100}%`;
  return make("div", { className: "stat" }, [
    make("span", { textContent: stat.name.replace("-", " ") }),
    make("div", { className: "track" }, [fill]),
    make("span", { textContent: base_stat }),
  ]);
}

function pokemonCard(p) {
  const types = p.types.map((t) => t.type.name);
  const card = make("div", { className: "pokemon" }, [
    make("img", { src: artwork(p), alt: p.name }),
    make("h3", { textContent: `${p.name} #${p.id}` }),
    make("p", { textContent: `${types.join(", ")} type` }),
    ...p.stats.map(statRow),
  ]);
  card.style.setProperty("--type", typeColours[types[0]] || "#888");
  return card;
}

$("poke-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const box = $("poke-result");
  const name = $("poke-input").value.trim().toLowerCase().replace(/\s+/g, "-");
  if (!name) return box.replaceChildren(errorBox("Please type a name."));
  box.replaceChildren(spinner());
  try {
    box.replaceChildren(pokemonCard(await getJSON(`${POKE}/${encodeURIComponent(name)}`)));
  } catch (error) {
    box.replaceChildren(errorBox(error.status === 404
      ? "Pok\u00e9mon not found. Check the spelling."
      : "Something went wrong. Please try again."));
  }
});

/* ---------- Browse 12 per page, fetched in parallel ---------- */
let page = 0;

function miniCard(p) {
  return make("div", { className: "mini" }, [
    make("img", { src: artwork(p), alt: p.name }),
    make("div", { textContent: p.name }),
  ]);
}

async function loadPage() {
  const box = $("browse");
  box.replaceChildren(spinner());
  $("prev").disabled = $("next").disabled = true;
  $("page").textContent = `Page ${page + 1}`;
  let hasNext = false;
  try {
    const list = await getJSON(`${POKE}?limit=12&offset=${page * 12}`);
    hasNext = Boolean(list.next);
    const details = await Promise.all(list.results.map((item) => getJSON(item.url)));
    box.replaceChildren(...details.map(miniCard));
  } catch {
    box.replaceChildren(errorBox("Something went wrong while loading the list."));
  }
  $("prev").disabled = page === 0;
  $("next").disabled = !hasNext;
}

$("prev").addEventListener("click", () => { page--; loadPage(); });
$("next").addEventListener("click", () => { page++; loadPage(); });
loadPage();

/* ==================== Part B: Weather ==================== */
function describe(code) {
  if (code <= 1) return "\u2600\ufe0f Clear";
  if (code <= 3) return "\u2601\ufe0f Cloudy";
  if (code <= 48) return "\u{1F32B}\ufe0f Fog";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "\u2744\ufe0f Snow";
  if (code >= 95) return "\u26c8\ufe0f Thunderstorm";
  return "\u{1F327}\ufe0f Rain";
}

async function getWeather(city) {
  const geo = await getJSON("https://geocoding-api.open-meteo.com/v1/search?count=1&name="
    + encodeURIComponent(city));
  if (!geo.results?.length) throw new Error("NOT_FOUND");
  const place = geo.results[0];
  const data = await getJSON("https://api.open-meteo.com/v1/forecast"
    + `?latitude=${place.latitude}&longitude=${place.longitude}`
    + "&current=temperature_2m,wind_speed_10m,weather_code"
    + "&daily=temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto");
  return { place, ...data };
}

function weatherCard({ place, current, daily }) {
  const days = daily.time.map((date, i) => make("div", { className: "day" }, [
    make("b", { textContent: new Date(`${date}T12:00`).toLocaleDateString("en", { weekday: "short" }) }),
    make("span", { textContent: `${Math.round(daily.temperature_2m_max[i])}\u00b0` }),
    make("span", { textContent: `${Math.round(daily.temperature_2m_min[i])}\u00b0` }),
  ]));
  return make("div", { className: "weather" }, [
    make("h3", { textContent: [place.name, place.country].filter(Boolean).join(", ") }),
    make("div", { className: "temp", textContent: `${Math.round(current.temperature_2m)}\u00b0C` }),
    make("div", { textContent: `${describe(current.weather_code)}, wind ${current.wind_speed_10m} km/h` }),
    make("div", { className: "days" }, days),
  ]);
}

function errorText(error) {
  if (error.message === "NOT_FOUND") return "City not found. Check the spelling.";
  if (!navigator.onLine || error instanceof TypeError) return "No internet connection.";
  return "Something went wrong. Please try again.";
}

async function showWeather(city, box) {
  if (!city.trim()) return box.replaceChildren(errorBox("Please type a city name."));
  box.replaceChildren(spinner());
  try {
    box.replaceChildren(weatherCard(await getWeather(city.trim())));
  } catch (error) {
    box.replaceChildren(errorBox(errorText(error)));
  }
}

$("weather-form").addEventListener("submit", (event) => {
  event.preventDefault();
  showWeather($("city").value, $("weather-result"));
});

// Own-design task: two cities side by side
$("compare-form").addEventListener("submit", (event) => {
  event.preventDefault();
  ["a", "b"].forEach((id) => showWeather($(`city-${id}`).value, $(`result-${id}`)));
});
