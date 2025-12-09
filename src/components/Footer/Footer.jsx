import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-socials">
        <a href="#" className="social-icon"><FaGithub /></a>
        <a href="#" className="social-icon"><FaLinkedin /></a>
        <a href="#" className="social-icon"><FaTwitter /></a>
      </div>
      <p>&copy; {new Date().getFullYear()} Shane Anne G. Cosay. All rights reserved.</p>
    </footer>
  );
};

export default Footer;