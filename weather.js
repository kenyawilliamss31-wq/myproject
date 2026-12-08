const weatherInfo = document.getElementById("weather-info");

//
const weatherURL = "https://api.open-meteo.com/v1/forecast?latitude=39.81&longitude=-75.93" +
    "&current=temperature_2m,weather_code,wind_speed_10m" +
    "&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America/New_York";

// Open-Meteo sends the weather as a number code (example: 0 = clear sky).
// This function turns that number into words a student can understand.
function describeWeather(code) {
    if (code === 0) {
        return "Clear sky";
    } else if (code <= 3) {
        return "Partly cloudy";
    } else if (code <= 48) {
        return "Foggy";
    } else if (code <= 67) {
        return "Rainy";
    } else if (code <= 77) {
        return "Snowy";
    } else if (code <= 82) {
        return "Rain showers";
    } else {
        return "Thunderstorms";
    }
}

async function getWeather() {
    
    try {
        const response = await fetch(weatherURL);

        const data = await response.json();

        const temperature = Math.round(data.current.temperature_2m);
        const wind = Math.round(data.current.wind_speed_10m);
        const description = describeWeather(data.current.weather_code);

        weatherInfo.textContent = description + ", " + temperature + "°F, wind " + wind + " mph";

    } catch (error) {
        weatherInfo.textContent = "Weather is unavailable right now. Please try again later.";
    }
}

getWeather();