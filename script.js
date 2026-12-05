
const cityInput = document.getElementById("cityInput");
const message = document.getElementById("message");

function getWeatherInfo(code) { function getWeatherInfo(code) {
    if (code === 0) {
        return {
            text: "Clear Sky",
            icon: "01d"
        };
    } else if ([1, 2, 3].includes(code)) {
        return {
            text: "Partly Cloudy",
            icon: "02d"
        };
    } else if ([45, 48].includes(code)) {
        return {
            text: "Fog",
            icon: "50d"
        };
    } else if ([51, 53, 55, 61, 63, 65].includes(code)) {
        return {
            text: "Rain",
            icon: "10d"
        };
    } else if ([71, 73, 75].includes(code)) {
        return {
            text: "Snow",
            icon: "13d"
        };
    } else if ([95, 96, 99].includes(code)) {
        return {
            text: "Thunderstorm",
            icon: "11d"
        };
    }

    return {
        text: "Cloudy",
        icon: "03d"
    };
}

    const weatherCodes = {
        0: ["Clear Sky", "☀️"],
        1: ["Mainly Clear", "🌤️"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Overcast", "☁️"],
        45: ["Foggy", "🌫️"],
        48: ["Foggy", "🌫️"],
        51: ["Light Drizzle", "🌦️"],
        53: ["Drizzle", "🌦️"],
        55: ["Heavy Drizzle", "🌧️"],
        61: ["Light Rain", "🌦️"],
        63: ["Rainy", "🌧️"],
        65: ["Heavy Rain", "🌧️"],
        71: ["Light Snow", "🌨️"],
        73: ["Snowy", "❄️"],
        75: ["Heavy Snow", "❄️"],
        80: ["Rain Showers", "🌧️"],
        81: ["Rain Showers", "🌧️"],
        82: ["Heavy Showers", "⛈️"],
        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm", "⛈️"],
        99: ["Thunderstorm", "⛈️"]
    };

    return weatherCodes[code] || ["Unknown Weather", "🌡️"];
}

async function getWeather() {

    const cityName = cityInput.value.trim();

    if (cityName === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    message.textContent = "Loading weather...";

    try {

        // Find city coordinates
        const geoUrl =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoUrl);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Try another name.");
        }

        const city = geoData.results[0];

        // Get weather using city coordinates
        const weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;

        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather data.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        const weather = getWeatherInfo(current.weather_code);

        // Display weather information
        document.getElementById("city").textContent =
            city.name + ", " + city.country;

        document.getElementById("temperature").textContent =
            Math.round(current.temperature_2m) + "°C";

        document.getElementById("condition").textContent =
            weather[0];

        document.getElementById("weatherIcon").textContent =
            weather[1];

        document.getElementById("humidity").textContent =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            current.wind_speed_10m + " km/h";

        message.textContent = "";

    } catch (error) {

        message.textContent = error.message;

    }
}

// Search when Enter is pressed
cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        getWeather();const weatherInfo = getWeatherInfo(data.current.weather_code);

document.getElementById("condition").textContent = weatherInfo.text;

document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`;
    }

});
