import React, { useEffect, useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { profile } from '../data';

const links = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  // The bar takes on the colours of whichever section is under it.
  useEffect(() => {
    const onScroll = () => {
      const under = links.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= 40);
      setActive(under.length ? under[under.length - 1].id : 'home');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav nav-${active} ${open ? 'nav-open' : ''}`}>
      <nav className="nav-row" aria-label="Primary">
        <a href="#home" className="nav-name" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
        <ul id="nav-links" className="nav-links">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
