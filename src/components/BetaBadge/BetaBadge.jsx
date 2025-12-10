import { track } from '@vercel/analytics';
import { Rocket } from 'lucide-react';
import styles from './BetaBadge.module.css';

const TESTFLIGHT_URL = 'https://testflight.apple.com/join/u2fg6HJq';

export default function BetaBadge({ variant = 'default', className = '' }) {
  const handleClick = () => {
    track('testflight_click', {
      location: window.location.pathname,
      variant
    });
  };

  if (variant === 'compact') {
    return (
      <a
        href={TESTFLIGHT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.compact} ${className}`}
        onClick={handleClick}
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
      onClick={handleClick}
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


