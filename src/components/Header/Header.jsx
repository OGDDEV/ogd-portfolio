import { useState } from 'react';
import { profile } from '../../data';
import './Header.css';

const links = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Services', 'services'],
  ['Contact', 'contact'],
];

export function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}>
        <span className="brand-mark">O</span>
        {profile.brand}
      </a>
      <button
        className="menu-button"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        <span />
        <span />
      </button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
        <a href="#home" onClick={closeMenu}>Home</a>
        {links.map(([label, id]) => (
          <a href={`#${id}`} key={id} onClick={closeMenu}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
