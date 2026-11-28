// =====================================================
//  SkyNow - Weather app (modern JavaScript)
//  API: Open-Meteo (free, no API key, every city worldwide)
//  Concepts used: async/await, try/catch, Promise,
//  fetch, debounce, destructuring, template literals
// =====================================================

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// ---------- DOM elements ----------
const $ = (selector) => document.querySelector(selector);

const els = {
    form: $("#searchForm"),
    input: $("#cityInput"),
    suggestions: $("#suggestions"),
    locateBtn: $("#locateBtn"),
    status: $("#status"),
    weather: $("#weather"),
    cityName: $("#cityName"),
    localTime: $("#localTime"),
    condition: $("#condition"),
    icon: $("#icon"),
    temp: $("#temp"),
    feels: $("#feels"),
    humidity: $("#humidity"),
    wind: $("#wind"),
    pressure: $("#pressure"),
    sunrise: $("#sunrise"),
    sunset: $("#sunset"),
    forecast: $("#forecast"),
    unitButtons: document.querySelectorAll(".unit-btn"),
    particles: $("#particles"),
};

// ---------- App state ----------
const state = {
    unit: localStorage.getItem("unit") || "C",
    place: null, // { name, lat, lon }
    data: null,  // last weather response
};

// ---------- Weather code -> [text, day icon, night icon, theme] ----------
const WEATHER_CODES = {
    0: ["Clear sky", "☀️", "🌙", "clear"],
    1: ["Mainly clear", "🌤️", "🌙", "clear"],
    2: ["Partly cloudy", "⛅", "☁️", "cloudy"],
    3: ["Overcast", "☁️", "☁️", "cloudy"],
    45: ["Fog", "🌫️", "🌫️", "fog"],
    48: ["Rime fog", "🌫️", "🌫️", "fog"],
    51: ["Light drizzle", "🌦️", "🌧️", "rain"],
    53: ["Drizzle", "🌦️", "🌧️", "rain"],
    55: ["Heavy drizzle", "🌧️", "🌧️", "rain"],
    56: ["Freezing drizzle", "🌧️", "🌧️", "rain"],
    57: ["Freezing drizzle", "🌧️", "🌧️", "rain"],
    61: ["Light rain", "🌦️", "🌧️", "rain"],
    63: ["Rain", "🌧️", "🌧️", "rain"],
    65: ["Heavy rain", "🌧️", "🌧️", "rain"],
    66: ["Freezing rain", "🌧️", "🌧️", "rain"],
    67: ["Freezing rain", "🌧️", "🌧️", "rain"],
    71: ["Light snow", "🌨️", "🌨️", "snow"],
    73: ["Snow", "❄️", "❄️", "snow"],
    75: ["Heavy snow", "❄️", "❄️", "snow"],
    77: ["Snow grains", "❄️", "❄️", "snow"],
    80: ["Rain showers", "🌦️", "🌧️", "rain"],
    81: ["Rain showers", "🌧️", "🌧️", "rain"],
    82: ["Violent showers", "⛈️", "⛈️", "storm"],
    85: ["Snow showers", "🌨️", "🌨️", "snow"],
    86: ["Heavy snow showers", "❄️", "❄️", "snow"],
    95: ["Thunderstorm", "⛈️", "⛈️", "storm"],
    96: ["Thunderstorm + hail", "⛈️", "⛈️", "storm"],
    99: ["Severe thunderstorm", "⛈️", "⛈️", "storm"],
};

function describe(code, isDay = 1) {
    const [text, dayIcon, nightIcon, theme] = WEATHER_CODES[code] || ["Unknown", "🌡️", "🌡️", "cloudy"];
    return { text, icon: isDay ? dayIcon : nightIcon, theme };
}

// ---------- Small helpers ----------
const toUnit = (c) => Math.round(state.unit === "C" ? c : (c * 9) / 5 + 32);
const tempText = (c) => `${toUnit(c)}°`;

function debounce(fn, delay = 350) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

function showStatus(message, type = "info") {
    els.status.textContent = message;
    els.status.className = `status ${type}`;
    els.status.hidden = false;
}

function hideStatus() {
    els.status.hidden = true;
}

async function getJSON(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Server error, please try again.");
    return res.json();
}

// ---------- API calls ----------
async function searchCities(query, count = 6) {
    const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=${count}&language=en&format=json`;
    const data = await getJSON(url);
    return data.results || [];
}

async function fetchWeather(lat, lon) {
    const params = new URLSearchParams({
        latitude: lat,
        longitude: lon,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,surface_pressure,wind_speed_10m",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
        timezone: "auto",
        forecast_days: 7,
    });
    return getJSON(`${WEATHER_URL}?${params}`);
}

function placeLabel({ name, admin1, country }) {
    return [name, admin1 && admin1 !== name ? admin1 : null, country].filter(Boolean).join(", ");
}

// ---------- Load weather for a place ----------
async function loadWeather(place) {
    try {
        showStatus("Loading weather...", "info");
        els.weather.hidden = true;

        state.place = place;
        state.data = await fetchWeather(place.lat, place.lon);

        localStorage.setItem("lastPlace", JSON.stringify(place));
        render();
        hideStatus();
    } catch (err) {
        showStatus(err.message.includes("fetch") ? "No internet connection." : err.message, "error");
    }
}

// ---------- Animated background scene ----------
let currentScene = "";
const rand = (min, max) => Math.random() * (max - min) + min;

function buildScene(kind, isDay, code) {
    const key = `${kind}-${isDay}-${code}`;
    if (key === currentScene) return; // unit toggle par dobara scene na banao
    currentScene = key;

    const box = els.particles;
    box.innerHTML = "";

    // helper: ek hi class ke `count` elements banata hai
    const add = (className, count, style) => {
        for (let i = 0; i < count; i++) {
            const el = document.createElement("span");
            el.className = className;
            style(el);
            box.appendChild(el);
        }
    };

    const sun = () => add("sun", 1, () => {});
    const moon = () => add("moon", 1, () => {});

    const stars = (n) =>
        add("star", n, (el) => {
            const size = rand(1, 3);
            el.style.width = el.style.height = `${size}px`;
            el.style.top = `${rand(0, 75)}%`;
            el.style.left = `${rand(0, 100)}%`;
            el.style.animationDuration = `${rand(2, 5)}s`;
            el.style.animationDelay = `-${rand(0, 5)}s`;
        });

    const clouds = (n, dark = false) =>
        add(dark ? "cloud dark-cloud" : "cloud", n, (el) => {
            const width = rand(160, 300);
            const duration = rand(45, 90);
            el.style.width = `${width}px`;
            el.style.height = `${width * 0.3}px`;
            el.style.top = `${rand(2, 45)}%`;
            el.style.animationDuration = `${duration}s`;
            el.style.animationDelay = `-${rand(0, duration)}s`;
        });

    const rain = (n) =>
        add("drop", n, (el) => {
            el.style.left = `${rand(0, 110)}%`;
            el.style.height = `${rand(14, 26)}px`;
            el.style.animationDuration = `${rand(0.6, 1.1)}s`;
            el.style.animationDelay = `-${rand(0, 1)}s`;
        });

    const snow = (n) =>
        add("flake", n, (el) => {
            const size = rand(3, 8);
            el.style.width = el.style.height = `${size}px`;
            el.style.left = `${rand(0, 100)}%`;
            el.style.animationDuration = `${rand(8, 16)}s`;
            el.style.animationDelay = `-${rand(0, 16)}s`;
        });

    const fog = (n) =>
        add("fogband", n, (el, ) => {
            el.style.top = `${rand(10, 80)}%`;
            el.style.animationDuration = `${rand(10, 18)}s`;
            el.style.animationDelay = `-${rand(0, 10)}s`;
        });

    switch (kind) {
        case "clear":
            if (isDay) { sun(); clouds(2); }
            else { stars(80); moon(); }
            break;
        case "cloudy":
            if (isDay) { if (code === 2) sun(); clouds(6); }
            else { stars(40); moon(); clouds(5); }
            break;
        case "rain":
            clouds(5, true);
            rain(70);
            break;
        case "storm":
            clouds(6, true);
            rain(110);
            add("bolt", 1, () => {});
            break;
        case "snow":
            clouds(4);
            snow(55);
            break;
        case "fog":
            fog(4);
            clouds(2);
            break;
    }
}

// ---------- Render UI ----------
function render() {
    const { current, daily } = state.data;
    const info = describe(current.weather_code, current.is_day);

    document.body.dataset.theme = `${info.theme}-${current.is_day ? "day" : "night"}`;
    buildScene(info.theme, current.is_day, current.weather_code);

    els.cityName.textContent = state.place.name;
    els.localTime.textContent = formatLocalTime(current.time);
    els.condition.textContent = info.text;
    els.icon.textContent = info.icon;
    els.temp.textContent = tempText(current.temperature_2m);

    els.feels.textContent = tempText(current.apparent_temperature);
    els.humidity.textContent = `${current.relative_humidity_2m}%`;
    els.wind.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    els.pressure.textContent = `${Math.round(current.surface_pressure)} hPa`;
    els.sunrise.textContent = daily.sunrise[0].slice(11, 16);
    els.sunset.textContent = daily.sunset[0].slice(11, 16);

    els.forecast.innerHTML = daily.time
        .map((date, i) => {
            const day = describe(daily.weather_code[i]);
            const label = i === 0 ? "Today" : new Date(`${date}T00:00`).toLocaleDateString("en-US", { weekday: "short" });
            const rain = daily.precipitation_probability_max[i] ?? 0;
            return `
                <div class="day">
                    <span class="day-name">${label}</span>
                    <span class="day-icon">${day.icon}</span>
                    <span class="day-rain">💧 ${rain}%</span>
                    <span class="day-temp"><b>${tempText(daily.temperature_2m_max[i])}</b> <small>${tempText(daily.temperature_2m_min[i])}</small></span>
                </div>`;
        })
        .join("");

    els.weather.hidden = false;
    updateUnitButtons();
}

// API time is already the city's LOCAL time (timezone=auto)
function formatLocalTime(iso) {
    const date = new Date(iso);
    return date.toLocaleString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit",
    });
}

function updateUnitButtons() {
    els.unitButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.unit === state.unit));
}

// ---------- Search suggestions ----------
function hideSuggestions() {
    els.suggestions.hidden = true;
    els.suggestions.innerHTML = "";
}

function pickCity(city) {
    const place = { name: city.name, lat: city.latitude, lon: city.longitude, label: placeLabel(city) };
    els.input.value = place.label;
    hideSuggestions();
    loadWeather(place);
}

async function showSuggestions() {
    const query = els.input.value.trim();
    if (query.length < 2) return hideSuggestions();

    try {
        const cities = await searchCities(query);
        if (!cities.length) return hideSuggestions();

        els.suggestions.innerHTML = "";
        cities.forEach((city) => {
            const li = document.createElement("li");
            li.textContent = placeLabel(city);
            li.addEventListener("click", () => pickCity(city));
            els.suggestions.appendChild(li);
        });
        els.suggestions.hidden = false;
    } catch {
        hideSuggestions();
    }
}

// ---------- Events ----------
els.input.addEventListener("input", debounce(showSuggestions));

els.form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = els.input.value.trim();
    if (!query) return showStatus("Please type a city name.", "error");

    try {
        showStatus("Searching...", "info");
        const cities = await searchCities(query, 1);
        if (!cities.length) return showStatus(`"${query}" not found. Check the spelling.`, "error");
        pickCity(cities[0]);
    } catch (err) {
        showStatus("Could not search. Check your internet.", "error");
    }
});

els.locateBtn.addEventListener("click", () => {
    if (!navigator.geolocation) return showStatus("Location is not supported in this browser.", "error");
    showStatus("Getting your location...", "info");
    navigator.geolocation.getCurrentPosition(
        ({ coords }) => loadWeather({ name: "My Location", lat: coords.latitude, lon: coords.longitude }),
        () => showStatus("Location permission denied.", "error")
    );
});

els.unitButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
        state.unit = btn.dataset.unit;
        localStorage.setItem("unit", state.unit);
        updateUnitButtons();
        if (state.data) render();
    })
);

document.addEventListener("click", (e) => {
    if (!els.form.contains(e.target)) hideSuggestions();
});

// ---------- Start ----------
function init() {
    updateUnitButtons();
    const saved = JSON.parse(localStorage.getItem("lastPlace") || "null");
    loadWeather(saved || { name: "Karachi", lat: 24.8607, lon: 67.0011 });
}

init();