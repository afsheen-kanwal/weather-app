<p align="center">
  <img src="assets/banner.svg" alt="SkyNow - weather app banner" width="100%">
</p>

<p align="center">
  <a href="https://afsheen-kanwal.github.io/weather-app/"><b>🌐 Live Demo</b></a>
  &nbsp;·&nbsp;
  <a href="#-features">Features</a>
  &nbsp;·&nbsp;
  <a href="#-getting-started">Getting Started</a>
  &nbsp;·&nbsp;
  <a href="#-what-i-learned">What I Learned</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/API-Open--Meteo-38a8f5?style=for-the-badge" alt="Open-Meteo API">
</p>

---

## ☁️ About

**SkyNow** is a modern, responsive weather app that shows the current weather and a 7-day forecast for **any city in the world**. The whole page changes with the weather: the background colours, the animated scene (sun, stars, clouds, rain, snow, lightning) and day or night mode all follow the real conditions of the city you search.

It is built with plain **HTML, CSS and JavaScript**: no frameworks, no libraries, and **no API key needed**.

<!--
  After you record your demo, save it as assets/demo.gif,
  then delete this comment tag to show it here:

<p align="center">
  <img src="assets/demo.gif" alt="SkyNow demo" width="720">
</p>
-->

## ✨ Features

- 🔍 **Search any city worldwide** with live autocomplete suggestions (handles cities that share a name)
- 📍 **Use my location** button (browser geolocation)
- 🌡️ Current temperature, feels like, humidity, wind, pressure, sunrise and sunset
- 📅 **7-day forecast** with rain chance
- 🔄 **°C / °F** toggle that remembers your choice
- 🎨 **Dynamic themes**: 8 weather looks, each with a day and a night version
- 🌧️ **Animated background**: sun glow, twinkling stars, drifting clouds, falling rain and snow, lightning flashes, fog
- 🕒 Shows the **local time of the searched city**
- 💾 Remembers your last searched city (localStorage)
- 📱 Fully **responsive** (mobile, tablet, desktop)
- ♿ Respects `prefers-reduced-motion` for people who dislike animation
- ⚠️ Friendly loading and error messages (city not found, no internet)

## 🛠️ Tech Stack

| Area | Used |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3 (Grid, Flexbox, glassmorphism, keyframe animations, CSS variables) |
| Logic | JavaScript ES6+ (`async/await`, `fetch`, `try/catch`, destructuring, template literals) |
| Data | [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) and [Open-Meteo Forecast API](https://open-meteo.com/en/docs) |

## 🚀 Getting Started

No installation or API key needed.

```bash
# 1. Clone the repository
git clone https://github.com/afsheen-kanwal/weather-app.git

# 2. Go into the folder
cd weather-app

# 3. Open index.html in your browser
#    (or use the VS Code "Live Server" extension)
```

## ⚙️ How It Works

1. As you type, the app calls the **Geocoding API** (debounced) to suggest matching cities.
2. When you pick a city, its latitude and longitude are sent to the **Forecast API**.
3. The weather code from the response decides the **theme, icon and animated scene**.
4. The result is rendered into the page and saved in `localStorage`.

```
City name ──► Geocoding API ──► lat / lon ──► Forecast API ──► UI + themed animation
```

## 📁 Project Structure

```
weather-app/
├── assets/
│   └── banner.svg     # animated README banner
├── index.html         # page structure
├── style.css          # themes, layout, animations
├── app.js             # API calls, rendering, scene builder
└── README.md
```

## 📚 What I Learned

- Writing **asynchronous JavaScript** with `async/await` and handling errors with `try/catch`
- Working with **real REST APIs** and chaining two requests together
- **Debouncing** user input so the API is not called on every keystroke
- Building responsive layouts with CSS Grid, including fixing overflow bugs on small screens
- Creating **CSS animations** and generating them dynamically from JavaScript
- Saving user preferences with **localStorage**

## 🔮 Future Improvements

- [ ] Hourly forecast chart
- [ ] Air quality index
- [ ] Save favourite cities
- [ ] Manual light / dark theme switch

## 👩‍💻 Author

**Afsheen Kanwal**: Frontend Developer from Karachi, Pakistan

- GitHub: [@afsheen-kanwal](https://github.com/afsheen-kanwal)




<p align="center">
  Made with ❤️ and a lot of ☕ in Karachi<br>
  If you like this project, please give it a ⭐
</p>
