import { useState, useEffect } from 'react';
import styles from './LoadingScreen.module.css';

export default function LoadingScreen() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <span className={styles.bracket}>{'{'}</span>
          <span className={styles.initials}>SS</span>
          <span className={styles.bracket}>{'}'}</span>
        </div>
        <p className={styles.text}>
          Randomizing experience{dots}
        </p>
      </div>
    </div>
  );
}
