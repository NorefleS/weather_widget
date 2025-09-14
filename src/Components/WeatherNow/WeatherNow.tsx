import { ReactElement } from 'react';
import styles from './weatherNow.module.css';

interface WeatherNowProps {
    city: string;
    loading: boolean | ReactElement;
    error?: string | null;
    temp: string | null;
    description: string | null;
    icon: string | null;
    pressure: string | null;
    humidity: string | null;
    speed: string | null;
    sunrise: string | null;
    sunset: string | null;
}

function WeatherNow({
        city,
        loading,
        temp,
        description,
        icon,
        pressure,
        humidity,
        speed,
        sunrise,
        sunset
    }: WeatherNowProps) {
    
    const iconUrl = icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : "";

    return (
        <div className={styles.weatherBlock}>
            <div className={styles.weatherNowBlock}>
                
                <span className={styles.city}>{loading? loading : city}</span>
                
                <div className={styles.tempIconBlock}>
                    <span className={styles.temp}>{temp}</span>
                    <span className={`${styles.iconBlock} ${styles.weatherBlockSpan}`}>{description} {icon? <img className={styles.icon} src={iconUrl} alt="Иконка погоды"/> : null}</span>
                </div>
                
                <div className={styles.weatherInfo}>
                    <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                        <span className={styles.weatherBlockSpan}>{pressure}</span>
                        <span className={styles.weatherBlockSpan}>{humidity}</span>
                        <span className={styles.weatherBlockSpan}>{speed}</span>
                    </div>
                    <div className={styles.sunTimeBlock}>
                        <span className={styles.weatherBlockSpan}>{sunrise}</span>
                        <span className={styles.weatherBlockSpan}>{sunset}</span>
                    </div>
                </div>
            </div>
        </div>   
    )
}

export default WeatherNow;