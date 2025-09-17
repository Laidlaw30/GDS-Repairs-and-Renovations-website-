import React from "react";
import { Link } from "react-router-dom";  // ✅ for SPA navigation
import facebookLogo from "./assets/Facebook-logo.png";  // ✅ adjust path
import xLogo from "./assets/X-logo.png";
import instagramLogo from "./assets/Instagram-logo.jpg";

const Footer = () => {
  return (
    <footer>
      <div className="footer-content">
        <p>© GDS Handyman Services. All rights reserved.</p>
        
        <ul className="footer-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/testimonials">Testimonials</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/booking">Bookings</Link></li>
        </ul>

        <p className="footer-social">
          Follow us on:{" "}
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
            <img src={facebookLogo} alt="Facebook logo" className="social-icon" />
          </a>
          <a href="https://www.twitter.com" target="_blank" rel="noreferrer">
            <img src={xLogo} alt="X (Twitter) logo" className="social-icon" />
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            <img src={instagramLogo} alt="Instagram logo" className="social-icon" />
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;