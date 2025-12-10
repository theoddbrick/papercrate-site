import styles from './FeatureCard.module.css';

export default function FeatureCard({ icon, title, description, className = '' }) {
  const Icon = icon;
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.iconWrapper}>
        <Icon size={24} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}




