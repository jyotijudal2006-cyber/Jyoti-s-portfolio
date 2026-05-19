import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { portfolioData } from '../data';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Resume' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <span className="logo"><span>{'{'}</span> JJ <span>{'}'}</span></span>
      </div>

      <button
        type="button"
        className="navbar-toggle d-lg-none"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item, index) => (
          <li key={item.id}>
            <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <a href={portfolioData.contact.email} className="btn-resume d-none d-lg-inline-flex">
        Resume
      </a>
    </header>
  );
}

export default Navbar;
