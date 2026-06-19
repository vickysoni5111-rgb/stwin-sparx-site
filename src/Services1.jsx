import React, { useState } from "react"; // useState import kiya
import { useNavigate } from "react-router-dom";
import "./Services1.css";
import Footer from "./Footer";
import ContactPopup from "./ContactForm"; // ContactPopup import kiya
import serviceImage from "./assets/computer.jpeg";

import {
  FaLaptopCode,
  FaCode,
  FaMobileAlt,
  FaRobot,
  FaSearch,
  FaCloud,
  FaPalette,
  FaCreditCard,
  FaBullhorn
} from "react-icons/fa";

const servicesData = [
  { title: "Web Development", desc: "Scalable, secure, and responsive web architectures.", icon: <FaLaptopCode />, path: "/web-home" },
  { title: "Software Development", desc: "Custom enterprise software built for longevity.", icon: <FaCode />, path: "/software-home" },
  { title: "Mobile Apps", desc: "High-performance iOS and Android solutions.", icon: <FaMobileAlt />, path: "/Mobile-page" },
  { title: "AI Agents", desc: "Intelligent autonomous agents for complex workflows.", icon: <FaRobot />, path: "/AIAgent-page" },
  { title: "SEO Strategy", desc: "Data-driven growth and search visibility mastery.", icon: <FaSearch />, path: "/SEO" },
  { title: "Cloud Services", desc: "Enterprise-grade cloud orchestration and DevOps.", icon: <FaCloud />, path: "/cloud" },
  { title: "UI/UX Design", desc: "Intuitive, human-centered digital experiences.", icon: <FaPalette />, path: "/UI/UX Design" },
  { title: "Payment Gateway", desc: "Secure enterprise-grade payment integration.", icon: <FaCreditCard /> },
  { title: "Social Media Marketing", desc: "Strategic brand growth and digital engagement.", icon: <FaBullhorn /> },
];

const Services1 = () => {
  const [showPopup, setShowPopup] = useState(false); // Popup state add ki
  const navigate = useNavigate();

  return (
    <div className="service-page">
      {/* Popup Triggered here */}
      <ContactPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />

      {/* HERO SECTION */}
      <section className="service-hero">
        <div className="service-left">
          <span className="service-tag">● NEXT-GEN ARCHITECTURE</span>
          <h1>Enterprise Solutions for<br />the <span>Digital Age</span></h1>
          <p>Accelerate your business transformation with our comprehensive suite of high-performance IT services and innovative technology solutions.</p>
          <div className="hero-btns">
            <button className="primary-btn" onClick={() => setShowPopup(true)}>
              Start Your Project
            </button>
            <button className="secondary-btn">View Methodology</button>
          </div>
        </div>
        <div className="service-right">
          <div className="hero-img-wrapper"><img src={serviceImage} alt="IT Services" /></div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">
        <h2>Complete IT Services for Every Need</h2>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index} onClick={() => service.path && navigate(service.path)} style={{ cursor: service.path ? "pointer" : "default" }}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <span className="explore-link">Explore →</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="cta-left">
          <h2>Ready to Transform<br />Your Business?</h2>
          <p>Join 200+ enterprise partners who have accelerated their growth with STWIN SPARX IT ecosystem.</p>
          <div className="cta-buttons">
            <button className="primary-btn" onClick={() => setShowPopup(true)}>
              Consult with our Architects
            </button>
            <button className="secondary-btn dark-btn">View Case Studies</button>
          </div>
        </div>
        <div className="stats-grid">
          <div className="stat-card"><h3>150+</h3><span>GLOBAL CLIENTS</span></div>
          <div className="stat-card"><h3>99.9%</h3><span>SUCCESS RATE</span></div>
          <div className="stat-card"><h3>6+</h3><span>YEARS EXPERIENCE</span></div>
          <div className="stat-card"><h3>24/7</h3><span>MISSION SUPPORT</span></div>
        </div>
      </section>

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

      
      <Footer />
    </div>
  );
};

export default Services1;