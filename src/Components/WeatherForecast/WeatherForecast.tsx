import styles from './weatherForecast.module.css';

export type ForecastItem = {
    date: string;
    temp: number;
    icon: string;
};

interface WeatherForecastProps {
    forecast: ForecastItem[] | null;
}

function WeatherForecast({forecast}: WeatherForecastProps) {
    return(
        <ul className={styles.list}>
            {forecast?.map((day, index) => (
                <li key={index} className={styles.list__li}>
                    <img className={styles.icon} src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`} alt="Иконка погоды"/>
                    <span className={styles.forecastBlockSpan}>{day.date}</span>
                    <span className={styles.forecastBlockSpan}>{day.temp}°C</span>
                </li>
            ))}
        </ul>
    )
}

export default WeatherForecast;