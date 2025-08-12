const apiKey = "71140bdd071b3d858275914dac3b9d20"; // Get from https://openweathermap.org/api

function getWeather() {
    const city = document.getElementById("cityInput").value;
    if (!city) {
        alert("Please enter a city name");
        return;
    }
    fetchWeatherData(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
}

function getLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetchWeatherData(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
        }, () => {
            alert("Location access denied.");
        });
    } else {
        alert("Geolocation is not supported by your browser.");
    }
}

function fetchWeatherData(url) {
    fetch(url)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(() => alert("Error fetching weather data."));
}

function displayWeather(data) {
    if (data.cod !== 200) {
        document.getElementById("weatherResult").innerHTML = `<p>${data.message}</p>`;
        return;
    }
    document.getElementById("weatherResult").innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>☁️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
    `;
}
