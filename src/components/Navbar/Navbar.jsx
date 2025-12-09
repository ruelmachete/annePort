import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [click, setClick] = useState(false);
  const handleClick = () => setClick(!click);
  const closeMenu = () => setClick(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">PORTFOLIO.</div>
      
      <div className="hamburger" onClick={handleClick}>
        {click ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={click ? "nav-menu active" : "nav-menu"}>
        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
          <li key={item} className="nav-item">
            <Link
              to={item}
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              onClick={closeMenu}
              className="nav-link"
              activeClass="active"
            >
              {item}
            </Link>
          </li>
        ))}
        {/* Theme Toggle Button Removed Here */}
      </ul>
    </nav>
  );
};

export default Navbar;