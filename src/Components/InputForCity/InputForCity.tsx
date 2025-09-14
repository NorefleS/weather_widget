import React from 'react';
import styles from './inputForCity.module.css';

type InputProps = {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function InputForCity({value, onChange}: InputProps) {
    return (
        <input
            className={styles.input}
            name='inputForCity'
            type="text"
            value={value}
            placeholder="Введите город или населенный пункт"
            onChange={onChange}
        />    
    )
}

export default InputForCity;