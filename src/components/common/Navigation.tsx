'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navigation.module.css';
import { IoMenu, IoClose } from "react-icons/io5";

const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showTopNav, setShowTopNav] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1500);
    };

    const handleScroll = () => {
      const scrollThreshold = window.innerHeight - 250;
      setShowTopNav(window.scrollY >= scrollThreshold);
    };

    handleResize();
    handleScroll();

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className={`${styles.nav} ${isMobile ? styles.mobileMenu : ''} ${showTopNav && !isMobile ? styles.smallMenu : ''}`}>
      {isMobile && (
        <button type="button" className={styles.menuIcon} onClick={toggleMenu} aria-label="Menu" aria-expanded={menuOpen}>
          {menuOpen ? <IoClose size={40} /> : <IoMenu size={40} />}
        </button>
      )}
      <div className={styles.navLinks} style={{ display: (isMobile && !menuOpen) ? 'none' : 'flex', paddingBottom: isMobile ? 25 : 0 }} onClick={() => setMenuOpen(false)}>
        <Link href="/#home" className={styles.navLink}>Home</Link>
        <Link href="/#about" className={styles.navLink}>About me</Link>
        <Link href="/#experience" className={styles.navLink}>Experience</Link>
        <Link href="/#portfolio" className={styles.navLink}>Portfolio</Link>
        <Link href="/#skills" className={styles.navLink}>Skills</Link>
      </div>
    </nav>
  );
}

export default Navigation;