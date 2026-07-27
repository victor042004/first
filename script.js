const apiKey = "GM3VNLFK9PNWJ2A7GJ8GR67PS";
let isCelsius = true;

document.getElementById("weather-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const location = document.getElementById("location-input").value.trim();
  if (location) fetchWeather(location);
});

document.getElementById("my-location").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      fetchWeather(`${lat},${lon}`);
    });
  } else {
    alert("Geolocation not supported");
  }
});

async function fetchWeather(location) {
  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("error").classList.add("hidden");
  document.getElementById("weather").classList.add("hidden");
  document.getElementById("forecast").classList.add("hidden");

  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=metric&key=${apiKey}&contentType=json`;
    const response = await fetch(url);
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`API Error ${response.status}: ${text}`);
    }
    const data = await response.json();
    displayWeather(data);
    displayForecast(data);
  } catch (err) {
    document.getElementById("error").textContent = err.message;
    document.getElementById("error").classList.remove("hidden");
  } finally {
    document.getElementById("loading").classList.add("hidden");
  }
}

function displayWeather(data) {
  const city = document.getElementById("city");
  const description = document.getElementById("description");
  const temperature = document.getElementById("temperature");

  city.textContent = `${data.resolvedAddress}`;
  description.textContent = `${getWeatherIcon(data.currentConditions.conditions)} ${data.currentConditions.conditions}`;
  temperature.textContent = `🌡 ${data.currentConditions.temp} °C`;

  setBackground(data.currentConditions.conditions);
  isCelsius = true;

  document.getElementById("weather").classList.remove("hidden");

  document.getElementById("toggle-unit").onclick = () => {
    if (isCelsius) {
      const fTemp = (data.currentConditions.temp * 9/5) + 32;
      temperature.textContent = `🌡 ${fTemp.toFixed(1)} °F`;
      document.getElementById("toggle-unit").textContent = "Switch to °C";
    } else {
      temperature.textContent = `🌡 ${data.currentConditions.temp} °C`;
      document.getElementById("toggle-unit").textContent = "Switch to °F";
    }
    isCelsius = !isCelsius;
  };
}

function displayForecast(data) {
  const forecastDiv = document.getElementById("forecast-cards");
  forecastDiv.innerHTML = "";

  data.days.slice(1, 6).forEach(day => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <p><b>${new Date(day.datetime).toLocaleDateString("en-US", { weekday: "short" })}</b></p>
      <p>${getWeatherIcon(day.conditions)}</p>
      <p>${day.temp}°C</p>
    `;
    forecastDiv.appendChild(card);
  });

  document.getElementById("forecast").classList.remove("hidden");
}

function setBackground(condition) {
  const body = document.body;
  body.className = "default"; 

  if (condition.includes("Rain")) body.className = "rainy";
  else if (condition.includes("Snow")) body.className = "snowy";
  else if (condition.includes("Cloud")) body.className = "cloudy";
  else if (condition.includes("Sunny") || condition.includes("Clear")) body.className = "sunny";
}

function getWeatherIcon(condition) {
  if (condition.includes("Rain")) return "🌧️";
  if (condition.includes("Snow")) return "❄️";
  if (condition.includes("Cloud")) return "☁️";
  if (condition.includes("Sunny") || condition.includes("Clear")) return "☀️";
  return "🌡️";
}