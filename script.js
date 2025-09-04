const weatherData = {
  Delhi: {
    temp: "35°C",
    condition: "Sunny",
    humidity: "30%",
    wind: "10 km/h"
  },
  Mumbai: {
    temp: "29°C",
    condition: "Humid",
    humidity: "85%",
    wind: "12 km/h"
  },
  Chennai: {
    temp: "33°C",
    condition: "Hot",
    humidity: "70%",
    wind: "15 km/h"
  },
  Kolkata: {
    temp: "31°C",
    condition: "Cloudy",
    humidity: "60%",
    wind: "9 km/h"
  },
  Bengaluru: {
    temp: "26°C",
    condition: "Cloudy",
    humidity: "65%",
    wind: "8 km/h"
  },
  Hyderabad: {
    temp: "32°C",
    condition: "Sunny",
    humidity: "40%",
    wind: "14 km/h"
  },
  Jaipur: {
    temp: "38°C",
    condition: "Dry",
    humidity: "25%",
    wind: "11 km/h"
  },
  Ahmedabad: {
    temp: "37°C",
    condition: "Hot",
    humidity: "28%",
    wind: "10 km/h"
  },
  Pune: {
    temp: "28°C",
    condition: "Pleasant",
    humidity: "55%",
    wind: "7 km/h"
  },
  Lucknow: {
    temp: "34°C",
    condition: "Sunny",
    humidity: "45%",
    wind: "10 km/h"
  },
  Bhopal: {
    temp: "30°C",
    condition: "Rainy",
    humidity: "75%",
    wind: "9 km/h"
  },
  Patna: {
    temp: "33°C",
    condition: "Humid",
    humidity: "80%",
    wind: "12 km/h"
  }
};

function showWeather() {
  const city = document.getElementById("citySelect").value;
  const resultDiv = document.getElementById("weatherResult");

  if (!city) {
    resultDiv.innerHTML = "❗ Please select a city.";
    return;
  }

  const data = weatherData[city];

  resultDiv.innerHTML = `
    <h2>${city}</h2>
    <p>🌡️ Temperature: ${data.temp}</p>
    <p>🌤️ Condition: ${data.condition}</p>
    <p>💧 Humidity: ${data.humidity}</p>
    <p>🌬️ Wind: ${data.wind}</p>
  `;
}
