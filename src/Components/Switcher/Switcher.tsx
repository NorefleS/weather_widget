import styles from './switcher.module.css';
import ToggleSwitch from '../ToggleSwitch/ToggleSwitch';

interface SwitcherProps {
    toggleStyle: boolean;
    toggleSwitcher: () => void;
}

function Switcher({toggleStyle, toggleSwitcher}: SwitcherProps) {
    return (
        <div className={styles.switcher}>
          <button className={`${styles.btnNow} ${styles.switcherBtn}`}>Текущая погода</button>
          <ToggleSwitch toggleStyle={toggleStyle} toggle={toggleSwitcher}/>
          <button className={`${styles.btnFiveDays} ${styles.switcherBtn}`}>Прогноз на 5 дней</button>
        </div>
       
    )
}

export default Switcher;