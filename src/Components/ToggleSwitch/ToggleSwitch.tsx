import { useState } from "react";
import styles from "./toggleswitch.module.css"

interface ToggleSwitchProps {
    toggleStyle: boolean;
    toggle: () => void;
}

function ToggleSwitch({toggleStyle, toggle}: ToggleSwitchProps) {
    return (
        <div className={`${styles.switch} ${toggleStyle ? styles.on : styles.off}`} onClick={toggle}>
            <div className={`${styles.circle} ${toggleStyle ? styles.circleOn : styles.circleOff}`}></div>
        </div>
  );
}

export default ToggleSwitch;