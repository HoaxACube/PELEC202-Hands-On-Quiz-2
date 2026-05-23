import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "5273a2e1f3ee2ee5bed4700944f825af";

  const getWeather = async () => {
    if (city.trim() === "") {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      setWeather({
        name: data.name,
        temperature: data.main.temp,
        condition: data.weather[0].main,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#87CEEB",
      fontFamily: "Arial",
    }}
  >
    <div
      style={{
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        width: "350px",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <h1 style={{ marginBottom: "20px", color: "#333" }}>
        🌤 Weather App
      </h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          width: "70%",
          borderRadius: "8px",
          border: "1px solid #ccc",
          outline: "none",
        }}
      />

      <button
        onClick={getWeather}
        style={{
          padding: "10px 15px",
          marginLeft: "10px",
          border: "none",
          borderRadius: "8px",
          background: "#007BFF",
          color: "white",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {loading && (
        <p style={{ marginTop: "20px", color: "#555" }}>
          Loading...
        </p>
      )}

      {error && (
        <p style={{ marginTop: "20px", color: "red" }}>
          {error}
        </p>
      )}

      {weather && (
        <div
          style={{
            marginTop: "25px",
            padding: "15px",
            background: "#f4f4f4",
            borderRadius: "10px",
          }}
        >
          <h2>{weather.name}</h2>

          <h1 style={{ margin: "10px 0", color: "#007BFF" }}>
            {weather.temperature}°C
          </h1>

          <p style={{ fontSize: "18px", color: "#555" }}>
            {weather.condition}
          </p>
        </div>
      )}
    </div>
  </div>
);;
}

export default App;