import { Rocket } from 'lucide-react';
import styles from './BetaBadge.module.css';

const TESTFLIGHT_URL = 'https://testflight.apple.com/join/u2fg6HJq';

export default function BetaBadge({ variant = 'default', className = '' }) {
  if (variant === 'compact') {
    return (
      <a
        href={TESTFLIGHT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.compact} ${className}`}
      >
        Join Beta
      </a>
    );
  }

  return (
    <a
      href={TESTFLIGHT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.badge} ${className}`}
    >
      <div className={styles.content}>
        <div className={styles.iconWrapper}>
          <Rocket size={20} />
        </div>
        <div className={styles.text}>
          <span className={styles.label}>Available on TestFlight</span>
          <span className={styles.action}>Join the Beta →</span>
        </div>
      </div>
      <div className={styles.glow}></div>
    </a>
  );
}


