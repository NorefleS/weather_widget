import styles from './forecastBtn.module.css';

interface ForecastBtnProps {
    onClick: () => void;
}

function ForecastBtn({onClick}: ForecastBtnProps) {
    return (
        <button
            className={styles.forecastBtn}
            onClick={onClick}>
                Получить прогноз погоды
        </button>
    )
}

export default ForecastBtn;