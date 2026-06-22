import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom"; // Hook import kiya
import "./Navbar.css";
import logo from "./assets/footer.png";
import ContactPopup from "./ContactForm";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  
  // useLocation se current path bina reload ke mil jayega
  const location = useLocation(); 

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          <Link to="/">
            <img src={logo} alt="logo" />
          </Link>
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link></li>
          <li><Link to="/services" className={location.pathname === "/services" ? "active" : ""}>Services</Link></li>
          <li><Link to="/Product" className={location.pathname === "/Product" ? "active" : ""}>Products</Link></li>
          <li><Link to="/portfolio" className={location.pathname === "/portfolio" ? "active" : ""}>Portfolio</Link></li>
          <li><Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About</Link></li>
          <li><Link to="/blog" className={location.pathname === "/blog" ? "active" : ""}>Blog</Link></li>
          <li><Link to="/Career" className={location.pathname === "/Career" ? "active" : ""}>Career</Link></li>
          <li><Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>Contact</Link></li>

          <button className="consult-btn mobile-btn" onClick={() => setShowPopup(true)}>
            Get Free Consultation
          </button>
        </ul>

        <button className="consult-btn desktop-btn" onClick={() => setShowPopup(true)}>
          Get Free Consultation
        </button>

        <div className={`menu-icon ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
      </nav>

      <ContactPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
    </>
  );
};

export default Navbar;