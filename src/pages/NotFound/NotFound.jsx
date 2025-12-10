import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.errorCode}>404</div>
          <h1 className={styles.title}>Page not found</h1>
          <p className={styles.description}>
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className={styles.actions}>
            <Link to="/" className={styles.primaryButton}>
              Go to Homepage
            </Link>
            <Link to="/support" className={styles.secondaryButton}>
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default NotFound;

