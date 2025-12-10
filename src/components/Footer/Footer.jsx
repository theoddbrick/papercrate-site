import Link from "next/link";
import { FileText } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}>
                <FileText />
              </span>
              papercrate
            </Link>
            <p className={styles.tagline}>
              Scan, organize, and search your documents with AI that respects
              your privacy.
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <span className={styles.linkTitle}>Download</span>
              <a
                href="https://apps.apple.com/app/apple-store/id6755945959?pt=127618846&ct=website-footer&mt=8"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.link} ${styles.appStoreLink}`}
              >
                App Store
              </a>
              <a
                href="https://testflight.apple.com/join/u2fg6HJq"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                TestFlight Beta
              </a>
            </div>

            <div className={styles.linkGroup}>
              <span className={styles.linkTitle}>Resources</span>
              <Link href="/support" className={styles.link}>
                Support
              </Link>
              <Link href="/privacy" className={styles.link}>
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} papercrate. All rights reserved.
          </p>
          <p className={styles.made}>
            Made with <span className={styles.heart}>♥</span> in Singapore
          </p>
        </div>
      </div>
    </footer>
  );
}

