import React, { useState } from "react";
import "./Navbar.css";
import logo from "./assets/footer.png";
import ContactPopup from "./ContactForm";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <nav className="navbar">

        {/* लोगो पर क्लिक करने पर होम पेज (/) पर जाने के लिए <a> टैग जोड़ा गया है */}
        <div className="nav-logo">
          <a href="/">
            <img src={logo} alt="logo" />
          </a>
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="/">Home</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/Portfolio">Products</a></li>
          <li><a href="/portfolio">Portfolio</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/blog">Blog</a></li>
          <li><a href="/Career">Career</a></li>
          <li><a href="/contact">Contact</a></li>

          <button
            className="consult-btn mobile-btn"
            onClick={() => setShowPopup(true)}
          >
            Get Free Consultation
          </button>
        </ul>

        <button
          className="consult-btn desktop-btn"
          onClick={() => setShowPopup(true)}
        >
          Get Free Consultation
        </button>

        <div
          className={`menu-icon ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

      </nav>

      <ContactPopup
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
      />

    </>
  );
};

export default Navbar;