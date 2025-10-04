const API_KEY = 'your_api_key_here'; // Replace with your actual API key

interface CityData {
    location: { 
        name: string;
        region: string;
        country: string;
    };
    current: {
        temp_c: number;
        temp_f: number;
        condition: { text: string; icon:string };
        feelslike_f: number;
    };
}

class City {
    name: string;
    temperature: [number, number];
    condition: string;
    icon: string;
    feelsLike: number;

    constructor(name: string, temperature: [number, number], condition: string, icon: string, feelsLike: number) {
        this.name = name;
        this.temperature = temperature;
        this.condition = condition;
        this.icon = icon;
        this.feelsLike = feelsLike;
    }

    describe(): string {
        return `${this.name}: ${this.temperature[0]}°F, ${this.temperature[1]}°C, ${this.condition}, feels like ${this.feelsLike}°F <img src="https:${this.icon}" alt="${this.condition}" width="50" height="50">`;
    }
}

const cache: { [key: string]: City } = {};

async function getCityWeather(cityName: string): Promise<City | undefined> {
    if (cache[cityName]) {
        return cache[cityName];
    }

    const res = await fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=no`);
    const data: CityData = (await res.json());

    
    if (data && data.current) {
    const fullName = `${data.location.name}, ${data.location.region}, ${data.location.country}`;
    const cityObj = new City(fullName, [data.current.temp_f, data.current.temp_c], data.current.condition.text, data.current.condition.icon, data.current.feelslike_f);
    cache[cityName] = cityObj;
    return cityObj;
    } else {
        return undefined;
    }
}

const requestedCity = document.querySelector("#cityInput") as HTMLInputElement;
const getWeatherBtn = document.querySelector("#getWeatherBtn") as HTMLButtonElement;
const outputDiv = document.querySelector("#output") as HTMLParagraphElement;

getWeatherBtn.addEventListener("click", async () => {
    const cityName = requestedCity.value.trim();
    const city = await getCityWeather(cityName);
    outputDiv.innerHTML +=`<p>${city ? city.describe() : "City not found"}</p>`;
});