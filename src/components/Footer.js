import React from 'react';
import './Footer.css';
import config from '../content/config.json';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>{config.business.name}</h3>
            <p>{config.business.tagline}</p>
            <p>{config.business.location}</p>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Phone: {config.business.phone}</p>
            <p>Email: {config.business.email}</p>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <p>IT Support & Consulting</p>
            <p>Network Solutions</p>
            <p>Cloud & AI Services</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} {config.business.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;