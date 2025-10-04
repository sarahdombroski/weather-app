var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const API_KEY = 'your_api_key_here'; // Replace with your actual API key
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
function getCityWeather(cityName) {
    return __awaiter(this, void 0, void 0, function* () {
        if (cache[cityName]) {
            return cache[cityName];
        }
        const res = yield fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=no`);
        const data = (yield res.json());
        if (data && data.current) {
            const fullName = `${data.location.name}, ${data.location.region}, ${data.location.country}`;
            const cityObj = new City(fullName, [data.current.temp_f, data.current.temp_c], data.current.condition.text, data.current.condition.icon, data.current.feelslike_f);
            cache[cityName] = cityObj;
            return cityObj;
        }
        else {
            return undefined;
        }
    });
}
const requestedCity = document.querySelector("#cityInput");
const getWeatherBtn = document.querySelector("#getWeatherBtn");
const outputDiv = document.querySelector("#output");
getWeatherBtn.addEventListener("click", () => __awaiter(void 0, void 0, void 0, function* () {
    const cityName = requestedCity.value.trim();
    const city = yield getCityWeather(cityName);
    outputDiv.innerHTML += `<p>${city ? city.describe() : "City not found"}</p>`;
}));
export {};
//# sourceMappingURL=weather.js.map