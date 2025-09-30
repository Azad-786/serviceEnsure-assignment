'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import "../styles/Header.css";

export default function Header() {
  const [mobileNavActive, setMobileNavActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  const toggleMobileNav = () => {
    setMobileNavActive(!mobileNavActive);
    document.body.classList.toggle("mobile-nav-active");
  };

  const handleLinkClick = () => {
    if (mobileNavActive) toggleMobileNav();
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
        document.body.classList.add("scrolled");
      } else {
        setScrolled(false);
        document.body.classList.remove("scrolled");
      }

      const sections = document.querySelectorAll("section[id]");
      let current = "#hero";

      sections.forEach((section) => {
        const offsetTop = section.offsetTop;
        const offsetBottom = offsetTop + section.offsetHeight;
        if (window.scrollY + 200 >= offsetTop && window.scrollY < offsetBottom) {
          current = `#${section.id}`;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        id="header"
        className={`header d-flex align-items-center fixed-top ${scrolled ? 'scrolled' : ''}`}
      >
        <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
          <Link href="#hero" className="logo d-flex align-items-center me-auto me-xl-0">
            <h1 className="sitename">CloudPRO</h1>
          </Link>

          <nav id="navmenu" className="navmenu">
            <ul>
              <li><a href="#hero" className={activeSection === "#hero" ? "active" : ""} onClick={handleLinkClick}>Home</a></li>
              <li><a href="#services" className={activeSection === "#services" ? "active" : ""} onClick={handleLinkClick}>Services</a></li>
              <li><a href="#features" className={activeSection === "#features" ? "active" : ""} onClick={handleLinkClick}>Features</a></li>
              <li><a href="#pricing" className={activeSection === "#pricing" ? "active" : ""} onClick={handleLinkClick}>Pricing</a></li>
              <li><a href="#contact" className={activeSection === "#contact" ? "active" : ""} onClick={handleLinkClick}>Contact</a></li>
            </ul>
            <i
              className={`mobile-nav-toggle d-xl-none bi ${mobileNavActive ? 'bi-x' : 'bi-list'}`}
              onClick={toggleMobileNav}
            ></i>
          </nav>

          <a className="btn-getstarted" style={{cursor:"pointer"}}>Get Started</a>
        </div>
      </header>

      {mobileNavActive && <div className="mobile-nav-overlay" onClick={toggleMobileNav}></div>}
    </>
  );
}
