'use client'
import styles from './Footer.module.css';
import SocialLinks from './SocialLinks';
import { useEffect, useState } from 'react';
import { MdCopyright } from 'react-icons/md';

const Footer: React.FC = () => {
  const [currentYear, setCurrentYear] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={`${styles.footerRow} ${styles.topFooter}`}>
        <span className={styles.signature}>Daniel Fischer</span>
        <div className={`links ${styles.links}`}>
          <SocialLinks />
        </div>
      </div>
      <div className={`${styles.footerRow} ${styles.bottomFooter}`}>
        <span className={styles.footerCopyright}>
          <MdCopyright size={12} /> 2021 - {currentYear}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
