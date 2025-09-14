import React, { useState } from 'react';
import styles from './App.module.css'
import { fetchWeather, geolocation, geolocationForecast, WeatherData, ForecastData, fetchWeatherForecast } from './Components/API/Api';
import Title from './Components/Title/Title';
import InputForCity from './Components/InputForCity/InputForCity';
import GeolocationBtn from './Components/GeolocationBtn/GeolocationBtn';
import ForecastBtn from './Components/ForecastBtn/ForecastBtn';
import Switcher from './Components/Switcher/Switcher';
import WeatherNow from './Components/WeatherNow/WeatherNow';
import WeatherForecast, { ForecastItem } from './Components/WeatherForecast/WeatherForecast';

function App() {
    const [city, setCity] = useState("");
    const [selectedCity, setSelectedCity] = useState("");
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [forecast, setForecast] = useState<ForecastItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [toggleState, setToggle] = useState(false);

    // Функция получения текущей погоды
    const getWeather = async () => {
        try {
            setLoading(true);
            setError(null);
            const weatherData = await fetchWeather(city, setWeather);
            setWeather(weatherData);
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
    };

    // Функция преобразования полученного прогноза погоды на 5 дней
    const forecastData = (forecastItem: ForecastData) => {
        const daily = forecastItem.list.filter((item) => item.dt_txt.includes("12:00:00"));
        const resultForecast: ForecastItem[] = daily.slice(0, 5).map((item) => {
            const date = new Date(item.dt_txt);
            const dayOfWeek = date.toLocaleDateString("ru-RU", { weekday: "long" });

            return {
                date: dayOfWeek,
                temp: Math.round(item.main.temp),
                icon: item.weather[0].icon,
            };
        });
        return resultForecast;
    }

    // Функция получения прогноза погоды на 5 дней
    const getForecast = async () => {
        try {
            const forecastNowData = await fetchWeatherForecast(city, setForecast);
            setForecast(forecastData(forecastNowData));
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
    }

    // Обработка введенных данных в инпут
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCity(e.target.value);
    };

    // Функция получения погоды по геолокации пользователя
    const handleGetLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const latitude = Math.floor(position.coords.latitude);
                const longitude = Math.floor(position.coords.longitude);

                // Текущая погода по геолокации
                const getGeolocation = async () => {
                    try {
                        const geoData = await geolocation(latitude, longitude, setWeather);
                        setWeather(geoData);
                        setSelectedCity(geoData.name);
                        setCity("");
                        setError(null);
                    } catch (err) {
                        if (err instanceof Error) {
                            setError(err.message);
                        }
                    }
                }

                // Прогноз погоды на 5 дней по геолокации
                const getGeolocationForecast = async () => {
                    try {
                        const geoForecastData = await geolocationForecast(latitude, longitude, setForecast);
                        setForecast(forecastData(geoForecastData));
                    } catch (err) {
                        if (err instanceof Error) {
                            setError(err.message);
                        }
                    }
                }

                if (toggleState) {
                    getGeolocation();
                    getGeolocationForecast();
                } else {
                    setForecast([]);
                    getGeolocation();
                }
                
            }, () => {
                setError("Доступ к геолокации запрещён");
                setWeather(null);
                setForecast([]);
            });
            }  else {
                setError("Геолокация не поддерживается этим браузером");
            }
    };

    // Флаг состояния для переключателя
    const changeToggle = () => {
        const newToggleState = !toggleState;
        setToggle(newToggleState);
    };

    // Обработка нажатия на кнопку "Получить прогноз"
    const handleForecastBtn = () => {
        setSelectedCity(city);
        
        if (toggleState) {
            getWeather();
            getForecast();
        } else {
            getWeather();
            setForecast([]);
        }
    };

    // Форматирование времени
    const formatTime = (timestamp: number) => {
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    // Конвертация для переменной давления
    const convertPressure = (hPa: number) => (hPa * 0.75006).toFixed(0);

    return (
        <div className={styles.app}>
            <Title />
            <div className={styles.inputBtnsBlock}>
                <InputForCity value={city} onChange={handleChange}/>
                <GeolocationBtn onClick={handleGetLocation}/>
                <ForecastBtn onClick={handleForecastBtn}/>
                <span className={styles.error}>{error? error : null}</span>
            </div>
            <Switcher toggleSwitcher={changeToggle} toggleStyle={toggleState}/>
            <WeatherNow
                city={selectedCity && !error? selectedCity : ""}
                loading={loading && <span>Загрузка...</span>}
                temp={weather ? `${Math.floor(weather.main.temp)}°C` : null}
                description={weather ? `${weather.weather[0].description.toUpperCase()}` : null}
                icon={weather? weather.weather[0].icon : null}
                pressure={weather ? `Давление: ${convertPressure(weather.main.pressure)} мм рт. ст.` : null}
                humidity={weather ? `Влажность: ${weather.main.humidity}%` : null}
                speed={weather ? `Скорость ветра: ${weather.wind.speed}м/с` : null}
                sunrise={weather ? `Восход солнца: ${formatTime(weather.sys.sunrise)}` : null}
                sunset={weather ? `Закат солнца: ${formatTime(weather.sys.sunset)}` : null}
                />
            <WeatherForecast
                forecast={forecast? forecast : null}
            />
        </div>
  );
}

export default App;
