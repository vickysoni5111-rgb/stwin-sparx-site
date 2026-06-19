import React from "react";
import "./ContactForm.css";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";
const ContactPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className="popup-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <span className="contact-tag">DROP A MESSAGE</span>

        <h2>Send Us a Message</h2>

        <p className="contact-subtitle">
          Fill out the form and we'll get back to you within 24 hours
        </p>

        <form className="contact-form">
          <div className="form-group">
            <label>Your Name *</label>
            <input type="text" placeholder="John Doe" />
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input type="email" placeholder="john@example.com" />
          </div>

          {/* Phone Number */}
        <div className="form-group">
  <label>Phone Number *</label>

  <div className="phone-wrapper">
    <select className="country-code">
      <option>🇮🇳 +91</option>
      <option>🇺🇸 +1</option>
      <option>🇬🇧 +44</option>
      <option>🇦🇪 +971</option>
      <option>🇨🇦 +1</option>
      <option>🇦🇺 +61</option>
    </select>

    <input
      type="tel"
      className="phone-input"
      placeholder="9876543210"
    />
  </div>
</div>
          <div className="form-group">
            <label>Company Name</label>
            <input
              type="text"
              placeholder="Your Company (Optional)"
            />
          </div>

          <div className="form-group">
            <label>Service Interested In</label>
            <select>
              <option>Select a service</option>
              <option>Web Development</option>
              <option>Mobile App Development</option>
              <option>UI/UX Design</option>
            </select>
          </div>

          <div className="form-group">
            <label>Budget Range</label>
            <select>
              <option>Select Budget</option>
              <option>₹10K - ₹50K</option>
              <option>₹50K - ₹1L</option>
              <option>₹1L+</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Project Details</label>
            <textarea
              rows="5"
              placeholder="Tell us about your project..."
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPopup;