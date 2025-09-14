export interface WeatherData {
    main: {
        temp: number;
        pressure: number;
        humidity: number;
    };
    name: string;
    coords: {
        lat: number;
        lon: number;
    }
    weather: {
        description: string;
        icon: string;
    }[];
    wind: {
        speed: number;
    };
    sys: {
        sunrise: number;
        sunset: number;
    };
}

export interface ForecastData {
    list: {
        dt: number;
        dt_txt: string;
        main: { temp: number };
        weather: { icon: string }[];
    }[];
}

const API_KEY = "d32fdd0700e766576938a9920cc788f2";

export async function fetchWeather(city: string, weatherNow: (info: null) => void): Promise<WeatherData> {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);

    if (!response.ok) {
        weatherNow(null);
        throw new Error("Ошибка при получении данных");
    }

    return response.json();
}

export async function fetchWeatherForecast(city: string, weatherForecast: (info: []) => void): Promise<ForecastData> {
    const responseForecast = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);

    if (!responseForecast.ok) {
        weatherForecast([]);
        throw new Error("Ошибка при получении прогноза на 5 дней");
    }

    return responseForecast.json();
}

export async function geolocation(lat: number, lon: number, weatherNow: (info: null) => void) {
    const responseGeo = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=ru`);
    
    if (!responseGeo.ok) {
        weatherNow(null);
        throw new Error("Ошибка при получении погоды");
    }

    return responseGeo.json();
}

export async function geolocationForecast(lat: number, lon: number, weatherForecast: (info: []) => void): Promise<ForecastData> {
    const responseGeoForecast = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=ru`);

    if (!responseGeoForecast.ok) {
        weatherForecast([]);
        throw new Error("Ошибка при получении погоды");
    }

    return responseGeoForecast.json();
}
