import { useState } from 'react';
import styles from './geolocationBtn.module.css';

interface GeolocationBtn {
    onClick: () => void;
}

function GeolocationBtn({onClick}: GeolocationBtn) {
    return (
        <button
            className={styles.geolocationBtn}
            onClick={onClick}>
                Моя геолокация
        </button>
    )
}

export default GeolocationBtn;