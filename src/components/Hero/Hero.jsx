import { useState } from 'react';
import styles from './Hero.module.css';
import { BOOKING_HREF } from '../../utils/bookingEmail';
import { useTheme } from '../../context/ThemeContext';

const navItems = [
  { label: 'About',   href: '#about' },
  { label: 'Stats',   href: '#attributes' },
  { label: 'Work',    href: '#projects' },
  { label: 'Shows',   href: '#shows' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Hero() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <section className={styles.hero}>
      <nav className={styles.nav}>
        <a href="#" className={styles.logo}>SF</a>

        {/* Desktop links */}
        <ul className={styles.navLinks}>
          {navItems.map(item => (
            <li key={item.label}>
              <a href={item.href} className={item.label === 'Contact' ? styles.navCta : undefined}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <button className={styles.themeToggle} onClick={toggle} aria-label="Toggle theme">
              {theme === 'dark' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
          </li>
        </ul>

        {/* Mobile right side: theme toggle + hamburger */}
        <div className={styles.mobileControls}>
          <button className={styles.themeToggle} onClick={toggle} aria-label="Toggle theme">
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>

          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {navItems.map(item => (
          <a key={item.label} href={item.href} className={styles.mobileLink} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <a href={BOOKING_HREF} className={styles.mobileCta} onClick={closeMenu}>
          Book a Session
        </a>
      </div>

      <div className={styles.content}>
        <div className={styles.textBlock}>
          <p className={styles.eyebrow}>Editorial &amp; Commercial Model</p>
          <h1 className={styles.name}>Sammy<br />Francis</h1>
          <p className={styles.tagline}>
            Where presence meets purpose.<br />
            Crafting visual stories that endure.
          </p>
          <div className={styles.actions}>
            <a href={BOOKING_HREF} className={styles.btnPrimary}>Book a Session</a>
            <a href="#projects" className={styles.btnSecondary}>View Work</a>
          </div>
        </div>

        <div className={styles.imageWrap}>
          <div className={styles.imageBg} />
          <img src="/okay.jpg" alt="Sammy Francis — Professional Model" className={styles.heroImg} />
          <div className={styles.badge}>
            <span className={styles.badgeNum}>5+</span>
            <span className={styles.badgeText}>Years<br />Experience</span>
          </div>
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
