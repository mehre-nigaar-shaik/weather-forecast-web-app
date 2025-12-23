import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [updatedTime, setUpdatedTime] = useState("");

  const setWeatherBackground = (condition) => {
    document.body.className = ""; // reset background

    switch (condition) {
      case "Clear":
        document.body.classList.add("clear");
        break;
      case "Clouds":
        document.body.classList.add("clouds");
        break;
      case "Rain":
        document.body.classList.add("rain");
        break;
      case "Mist":
        document.body.classList.add("mist");
        break;
      case "Snow":
        document.body.classList.add("snow");
        break;
      default:
        document.body.classList.add("default-bg");
    }
  };

  const getWeather = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/weather/${city}`
      );

      setWeather(res.data);
      setUpdatedTime(new Date().toLocaleTimeString());

      // 🔥 CHANGE BACKGROUND BASED ON WEATHER
      setWeatherBackground(res.data.weather[0].main);

    } catch {
      alert("City not found");
    }
  };

  return (
    <div className="app-container">
      <h2>Weather Forecast Web Application</h2>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Check Weather</button>

      {weather && (
        <div className="weather-box">
          <h3>{weather.name}</h3>

          <p className="temperature">{weather.main.temp} °C</p>

          <p className="feels-like">
            Feels like: {weather.main.feels_like} °C
          </p>

          <div className="min-max">
            <span>Min: {weather.main.temp_min} °C</span>
            <span>Max: {weather.main.temp_max} °C</span>
          </div>

          <hr />

          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind Speed: {weather.wind.speed} m/s</p>
          <p>Condition: {weather.weather[0].description}</p>

          <small>Last updated: {updatedTime}</small>
        </div>
      )}
    </div>
  );
}

export default App;
