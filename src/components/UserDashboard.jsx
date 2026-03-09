import { useState } from "react";

function UserDashboard({ onLogout }) {

  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {

    if (!location) return;

    try {

      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${location}`
      );

      const geoData = await geo.json();

      if (!geoData.results) {
        alert("Location not found");
        return;
      }

      const lat = geoData.results[0].latitude;
      const lon = geoData.results[0].longitude;

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );

      const weatherData = await weatherRes.json();

      setWeather(weatherData.current_weather);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="main-container">

      <div className="dashboard-box">

        <div className="top-bar">
          <h2>User Dashboard</h2>

          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>

        <div className="weather-box">

          <h3>Check Weather 🌤️</h3>

          <input
            type="text"
            placeholder="Enter location (ex: Hyderabad)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="weather-input"
          />

          <button className="weather-btn" onClick={getWeather}>
            Check Weather
          </button>

          {weather && (
            <div className="weather-result">
              <p>🌡 Temperature: {weather.temperature} °C</p>
              <p>💨 Wind Speed: {weather.windspeed} km/h</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default UserDashboard;