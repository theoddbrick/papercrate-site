import { Shield, Sparkles } from 'lucide-react';
import styles from './PrivacyBadge.module.css';

export default function PrivacyBadge({ variant = 'default' }) {
  if (variant === 'ai') {
    return (
      <div className={`${styles.badge} ${styles.ai}`}>
        <Sparkles size={14} />
        <span>On-Device AI</span>
      </div>
    );
  }

  return (
    <div className={styles.badge}>
      <Shield size={14} />
      <span>100% Private</span>
    </div>
  );
}




