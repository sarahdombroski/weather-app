import dotenv from "dotenv";
dotenv.config();
const API_KEY = process.env.WEATHER_API_KEY;
class City {
    constructor(name, temperature, condition, icon, feelsLike) {
        this.name = name;
        this.temperature = temperature;
        this.condition = condition;
        this.icon = icon;
        this.feelsLike = feelsLike;
    }
    describe() {
        return `${this.name}: ${this.temperature[0]}°F, ${this.temperature[1]}°C, ${this.condition}, feels like ${this.feelsLike}°F <img src="https:${this.icon}" alt="${this.condition}" width="50" height="50">`;
    }
}
const cache = {};
async function getCityWeather(cityName) {
    if (cache[cityName]) {
        return cache[cityName];
    }
    const res = await fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=no`);
    const data = (await res.json());
    if (data && data.current) {
        const fullName = `${data.location.name}, ${data.location.region}, ${data.location.country}`;
        const cityObj = new City(fullName, [data.current.temp_f, data.current.temp_c], data.current.condition.text, data.current.condition.icon, data.current.feelslike_f);
        cache[cityName] = cityObj;
        return cityObj;
    }
    else {
        return undefined;
    }
}
const requestedCity = document.querySelector("#cityInput");
const getWeatherBtn = document.querySelector("#getWeatherBtn");
const outputDiv = document.querySelector("#output");
getWeatherBtn.addEventListener("click", async () => {
    const cityName = requestedCity.value.trim();
    const city = await getCityWeather(cityName);
    outputDiv.innerHTML += `<p>${city ? city.describe() : "City not found"}</p>`;
});
//# sourceMappingURL=weather.js.map