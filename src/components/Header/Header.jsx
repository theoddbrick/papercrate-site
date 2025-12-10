"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import styles from "./Header.module.css";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setIsMenuOpen(false);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <FileText size={24} />
          </div>
          <span className={styles.logoText}>papercrate</span>
        </Link>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}>
          <Link
            href="/support"
            className={styles.navLink}
            onClick={handleNavClick}
          >
            Support
          </Link>
          <Link
            href="/privacy"
            className={styles.navLink}
            onClick={handleNavClick}
          >
            Privacy
          </Link>
        </nav>

        <button
          className={styles.menuButton}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {isMenuOpen && (
          <div className={styles.mobileMenu}>
            <nav className={styles.mobileNav}>
              <Link href="/support" className={styles.mobileNavLink} onClick={handleNavClick}>
                Support
              </Link>
              <Link href="/privacy" className={styles.mobileNavLink} onClick={handleNavClick}>
                Privacy
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}