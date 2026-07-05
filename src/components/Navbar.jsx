import { useEffect, useState } from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#story', label: 'Story' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <a className="brand-mark" href="#home" aria-label="Meron Gebrehiwet home">
        <span>MG</span>
        <small>systems with a pulse</small>
      </a>

      <div className="nav-links">
        {navItems.map((item) => (
          <a
            key={item.href}
            className={active === item.href.slice(1) ? 'active' : ''}
            href={item.href}
          >
            {item.label}
          </a>
        ))}
      </div>

      <a
        className="nav-icon"
        href="https://github.com/42wordtest"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Meron's GitHub"
      >
        <GitHubIcon fontSize="small" />
      </a>
    </nav>
  );
}
