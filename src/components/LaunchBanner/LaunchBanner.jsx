import { Apple } from 'lucide-react';
import styles from './LaunchBanner.module.css';

const APP_STORE_URL = 'https://apps.apple.com/app/apple-store/id6755945959?pt=127618846&ct=website-banner&mt=8';

export default function LaunchBanner() {
  return (
    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={styles.banner}>
      <div className={styles.content}>
        <Apple size={14} className={styles.icon} />
        <span className={styles.text}>
          <strong>Now Available</strong>
          <span className={styles.separator}>•</span>
          <span className={styles.highlight}>Download Free on the App Store</span>
        </span>
      </div>
    </a>
  );
}

