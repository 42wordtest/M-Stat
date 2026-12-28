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
    const sections = [...document.querySelectorAll('main section[id]')];
    function updateSection() {
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= 100)
        .pop();
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const id = current?.id === 'skills' ? 'story' : current?.id;
      setActive(atEnd ? 'contact' : id || 'home');
    }
    updateSection();
    window.addEventListener('scroll', updateSection);
    window.addEventListener('resize', updateSection);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
    };
  }, []);

  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <a className="brand-mark" href="#home" aria-label="Meron Gebrehiwet home">
        <span>MG</span>
        <small>Meron Gebrehiwet</small>
      </a>

      <div className="nav-links">
        {navItems.map((item) => (
          <a
            aria-current={active === item.href.slice(1) ? 'location' : undefined}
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
