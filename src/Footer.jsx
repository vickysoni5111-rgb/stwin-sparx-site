import React, { useState } from "react";
import { Link } from "react-router-dom"; // Navigation ke liye import
import "./Footer.css";
import logo from "./assets/footer.png";

import {
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-col company">
          <div className="footer-logo">
            <img src={logo} alt="STWIN SPARX Logo" />
          </div>
          <p className="company-description">
            A premium IT consultancy specializing in enterprise SaaS,
            mobile excellence, and strategic digital transformation.
          </p>
          <p className="company-description">Email: info@stwinsparx.com</p>
          <p className="company-description">Phone: +91 7738384009</p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/services" className="footer-nav-link">Services</Link></li>
            <li><Link to="/Product" className="footer-nav-link">Products</Link></li>
            <li><Link to="/portfolio" className="footer-nav-link">Portfolio</Link></li>
            <li><Link to="/about" className="footer-nav-link">About Us</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li><Link to="/Career" className="footer-nav-link">Careers</Link></li>
            <li><Link to="/blog" className="footer-nav-link">Blog</Link></li>
            <li><Link to="/terms" className="footer-nav-link">Terms of Service</Link></li>
            <li><Link to="/contact" className="footer-nav-link">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-col">
          <h3>Newsletter</h3>
          <p className="newsletter-text">Stay updated with the latest tech trends.</p>
          <div className="newsletter-box">
            <input type="email" placeholder="Email" />
            <button>▶</button>
          </div>
          <div className="social-icons">
            <a href="https://instagram.com/stwin_sparx" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://linkedin.com/company/stwinsparx" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
            <a href="https://youtube.com/@stwinsparx" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
            <a href="https://facebook.com/stwinsparx" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="https://x.com/stwinsparx" target="_blank" rel="noopener noreferrer"><FaXTwitter /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2019 STWIN SPARX Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;