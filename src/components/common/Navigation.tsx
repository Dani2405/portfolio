'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { IoMenu, IoClose } from "react-icons/io5";

const navStyles = {
  side: 'left-[5vh] top-[5vh] flex-col pl-[25px] pr-[100px] opacity-75',
  top: 'left-0 top-0 w-full flex-row bg-primary py-[20px] opacity-75',
  mobile: 'left-0 top-0 w-full flex-col bg-primary pt-[10px] opacity-90 shadow-[2px_2px_5px_#0f1011]',
};

const navLink = 'hover:text-bright laptop:mt-[5px]';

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

  const view = isMobile ? 'mobile' : showTopNav ? 'top' : 'side';

  return (
    <nav className={`fixed z-[9999] flex list-none items-start justify-evenly text-[28px] tracking-[5px] ${navStyles[view]}`}>
      {isMobile && (
        <button type="button" className="mr-[10px] h-[47px] cursor-pointer self-end border-0 bg-transparent p-0 text-body" onClick={toggleMenu} aria-label="Menu" aria-expanded={menuOpen}>
          {menuOpen ? <IoClose size={40} /> : <IoMenu size={40} />}
        </button>
      )}
      <div className={`w-full items-start justify-evenly laptop:w-auto laptop:items-center laptop:self-center ${view === 'top' ? 'flex-row' : 'flex-col'}`} style={{ display: (isMobile && !menuOpen) ? 'none' : 'flex', paddingBottom: isMobile ? 25 : 0 }} onClick={() => setMenuOpen(false)}>
        <Link href="/#home" className={navLink}>Home</Link>
        <Link href="/#about" className={navLink}>About me</Link>
        <Link href="/#experience" className={navLink}>Experience</Link>
        <Link href="/#portfolio" className={navLink}>Portfolio</Link>
        <Link href="/#skills" className={navLink}>Skills</Link>
      </div>
    </nav>
  );
}

export default Navigation;