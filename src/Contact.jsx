import React, { useState } from "react";
import "./Contact.css";
import ContactPopup from "./ContactForm";
import Footer from "./Footer";

import contactImage from "./assets/contact.png";
import udaipurImage from "./assets/udaipur.png";
import Explore from "./Explore";

const Contact = () => {
    const [showPopup, setShowPopup] = useState(false);
  return (
    <>
      <div className="contact-page">

        {/* HERO */}

        <section className="contact-hero">

          <div className="contact-left">

            <span className="contact-tag">
              CONNECT WITH EXCELLENCE
            </span>

            <h1>
              Let's Build Something
              <br />
              <span>Extraordinary</span> Together
            </h1>

            <p>
              Partner with STWIN SPARX to architect scalable solutions,
              secure your digital assets, and lead with AI-driven innovation.
            </p>

            <button
  className="contact-btn"
  onClick={() => setShowPopup(true)}
>
  Start Inquiry
  <span className="material-symbols-outlined">
    arrow_forward
  </span>
</button>

          </div>

          <div className="contact-right">
            <img
              src={contactImage}
              alt="Contact"
            />
          </div>

        </section>

        {/* CONTACT CARDS */}

       {/* CONTACT CARDS */}

<section className="contact-cards-section">

  <div className="contact-cards">
<div className="info-card">

  <div className="icon-box">
    <span className="material-symbols-outlined">
      mail
    </span>
  </div>

  <h3>Email Us</h3>

  <p>
    Reach our team for business inquiries and support.
  </p>

  <span>
    info@stwinsparx.com
  </span>

</div>

<div className="info-card">

  <div className="icon-box">
    <span className="material-symbols-outlined">
      call
    </span>
  </div>

  <h3>Call Us</h3>

  <p>
    Direct access to our consultants and support team.
  </p>

  <span>
    +91 7738384009
  </span>

</div>

<div className="info-card">

  <div className="icon-box">
    <span className="material-symbols-outlined">
      location_on
    </span>
  </div>

  <h3>Visit Us</h3>

  <p>
    Visit our office for project discussions and meetings.
  </p>

  <span>
    Udaipur, Rajasthan, India
  </span>

</div>

  </div>

</section>
        {/* PROJECT DISCOVERY */}

        <section className="project-section">

          <div className="project-left">

            <h2>Project Discovery</h2>

            <p>
              Share your project vision with us.
              Our technical architects will review your
              requirements and prepare a tailored strategy proposal.
            </p>

            <ul>

              <li>
                <span className="material-symbols-outlined check-icon">
                  check_circle
                </span>
                Confidential NDA Agreement
              </li>

              <li>
                <span className="material-symbols-outlined check-icon">
                  check_circle
                </span>
                Technical Feasibility Audit
              </li>

              <li>
                <span className="material-symbols-outlined check-icon">
                  check_circle
                </span>
                Transparent Cost Estimates
              </li>

            </ul>

            <div className="trusted">

              <p>TRUSTED BY INDUSTRY LEADERS</p>

              <div className="trusted-icons">

                <span className="material-symbols-outlined">
                  bolt
                </span>

                <span className="material-symbols-outlined">
                  diamond
                </span>

                <span className="material-symbols-outlined">
                  monitoring
                </span>

              </div>

            </div>

          </div>

        <div className="project-right">
  <form onSubmit={(e) => e.preventDefault()}>
    
    {/* ROW 1: Personal Identification */}
    <div className="row">
      <div className="input-field-group">
        <input type="text" placeholder="Full Name" required />
      </div>
      <div className="input-field-group">
        <input type="email" placeholder="Business Email" required />
      </div>
    </div>

    {/* ROW 2: Corporate & Communication Details */}
    <div className="row">
      <div className="input-field-group">
        <input type="text" placeholder="Company Name" />
      </div>
      <div className="input-field-group">
        <input 
          type="tel" 
          placeholder="Contact Number (e.g., +91 98765 43210)" 
          pattern="[0-9+ ]{10,15}" 
          required 
        />
      </div>
    </div>

    {/* ROW 3: Core Requirements Selection */}
    <div className="row">
      <div className="input-field-group">
        <select required defaultValue="">
          <option value="" disabled>Select a Service</option>
          <option>Web Engineering</option>
          <option>Mobile Development</option>
          <option>AI & Machine Learning</option>
          <option>Cloud Architecture</option>
          <option>Cybersecurity</option>
        </select>
      </div>
      <div className="input-field-group">
        <select required defaultValue="">
          <option value="" disabled>Estimated Budget Bracket</option>
          <option>Less than $5,000</option>
          <option>$5,000 - $20,000</option>
          <option>$20,000 - $50,000</option>
          <option>$50,000+</option>
        </select>
      </div>
    </div>

    {/* ROW 4: Location & Timelines */}
    <div className="row">
      <div className="input-field-group">
        <input type="text" placeholder="Business Location (City, Country)" required />
      </div>
      <div className="input-field-group">
        <select required defaultValue="">
          <option value="" disabled>Expected Project Timeline</option>
          <option>Urgent (Less than 1 month)</option>
          <option>1 to 3 Months</option>
          <option>3 to 6 Months</option>
          <option>Flexible / Long-term</option>
        </select>
      </div>
    </div>

    {/* ROW 5: Web Presence Reference */}
    <div className="full-width">
      <input type="url" placeholder="Current Website URL / LinkedIn Profile (Optional)" />
    </div>

   

    {/* ROW 7: Detailed Description Box */}
    <div className="input-field-group">
      <textarea rows="5" placeholder="Project Details & Specific Requirements..." required></textarea>
    </div>

    {/* SUBMIT TRIGGERS BUTTON */}
    <button type="submit" className="proposal-btn">
      <span className="btn-text">Send Inquiry Proposal</span>
      <span className="btn-shine"></span>
    </button>

  </form>
</div>
        </section>
        {/* GLOBAL ECOSYSTEM */}

<section className="global-section">

  <h2>
    Our Global Ecosystem
  </h2>

  <p>
    Strategically located in the world's leading
    technology hubs to serve you better.
  </p>

  <div className="global-grid">

    <div className="city-card">

      <img
        src={udaipurImage}
        alt="Udaipur"
      />

      <div className="overlay">

        <h3>Udaipur</h3>

        <p>
          Heritage & Business Destination
        </p>

        <span>
          Udaipur, Rajasthan, India
        </span>

      </div>

    </div>

  </div>

</section>

</div>
<Explore/>
  {/* FAQ SECTION */}

<section className="faq-section">

  <h2>Frequently Asked Questions</h2>

  <details className="faq-item">
    <summary>
      How do you handle project security and NDAs?
    </summary>

    <p>
      We prioritize intellectual property protection.
      Every engagement begins with a comprehensive
      Non-Disclosure Agreement (NDA). All code is stored
      in encrypted repositories and we follow strict
      ISO/IEC 27001 security standards.
    </p>
  </details>

  <details className="faq-item">
    <summary>
      What tech stacks does STWIN SPARX specialize in?
    </summary>

    <p>
      Our core expertise includes modern frameworks
      like React/Next.js for web, Flutter/Kotlin for
      mobile, and Python/PyTorch for AI. For cloud,
      we are certified partners with AWS, Azure,
      and Google Cloud.
    </p>
  </details>

  <details className="faq-item">
    <summary>
      What are typical project delivery timelines?
    </summary>

    <p>
      Timelines vary based on complexity.
      A typical MVP discovery phase takes
      2-4 weeks, with full product engineering
      cycles ranging from 3 to 6 months
      following an agile delivery model.
    </p>
  </details>
  

</section>


<ContactPopup
  isOpen={showPopup}
  onClose={() => setShowPopup(false)}
/>

      <Footer />
    </>
  );
};

export default Contact;