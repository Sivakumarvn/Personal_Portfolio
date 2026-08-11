import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
);

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  const [isDark, setIsDark] = useState(true);
  const [iconSpin, setIconSpin] = useState(false);

  // Apply theme to root element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Scroll detection & Scroll Spy
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Find the current active section
      const sections = NAV_LINKS.map(link => document.querySelector(link.href)).filter(Boolean) as HTMLElement[];
      let currentSection = 'Home';

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        // 150px offset accounts for the fixed navbar height + a little buffer
        if (window.scrollY >= sectionTop - 150) {
          const matchedLink = NAV_LINKS.find(link => link.href === `#${section.id}`);
          if (matchedLink) {
            currentSection = matchedLink.label;
          }
        }
      });

      setActiveLink(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to set initial state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);



  const handleNavClick = (label: string) => {
    setActiveLink(label);
    setMenuOpen(false);
  };

  const handleThemeToggle = () => {
    setIconSpin(true);
    setTimeout(() => setIconSpin(false), 400);
    setIsDark((prev) => !prev);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Logo */}
        <a href="#home" className="navbar__logo" onClick={() => handleNavClick('Home')}>
          <span className="navbar__logo-prefix">&gt;_</span>
          <span className="navbar__logo-name">
            Siva<span className="navbar__logo-accent">.dev</span>
          </span>
        </a>

        {/* Center dot separator (desktop) */}
        <span className="navbar__separator" aria-hidden="true">·</span>

        {/* Nav Links */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`navbar__link ${activeLink === link.label ? 'navbar__link--active' : ''}`}
                onClick={() => handleNavClick(link.label)}
              >
                {link.label}
                {activeLink === link.label && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="navbar__active-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="navbar__controls">
          {/* Theme toggle */}
          <button
            className={`navbar__icon-btn ${iconSpin ? 'navbar__icon-btn--spin' : ''}`}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={handleThemeToggle}
          >
            <span className="navbar__theme-icon">
              {isDark ? <MoonIcon /> : <SunIcon />}
            </span>
          </button>

          {/* Hamburger (mobile) */}
          <button
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={`navbar__mobile-menu ${menuOpen ? 'navbar__mobile-menu--open' : ''}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`navbar__mobile-link ${activeLink === link.label ? 'navbar__mobile-link--active' : ''}`}
                onClick={() => handleNavClick(link.label)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
