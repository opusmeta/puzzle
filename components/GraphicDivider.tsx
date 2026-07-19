import React from 'react';
import styles from './GraphicDivider.module.css';

export default function GraphicDivider() {
  return (
    <div className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.centerArea}>
          <img src="/razdel.svg" alt="Section Divider" className={styles.svg} />
        </div>
      </div>
      <div className={styles.dividerRow}>
        <div className={styles.sideLine}></div>
        <div className={styles.centerArea}></div>
        <div className={styles.sideLine}></div>
      </div>
    </div>
  );
}
