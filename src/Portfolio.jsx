import React, { useState } from "react";
import "./Portfolio.css";
import ContactPopup from "./ContactForm";
import Explore from "./Explore";
import mszSalon from "./assets/mszsalon.png";
import chsImg from "./assets/chs.png";
import ratlamiImg from "./assets/ratlami.png";
import Footer from "./Footer";

const Portfolio = () => {
  const [showPopup, setShowPopup] = useState(false);

  const projects = [
    {
      image: mszSalon,
      title: "MSZ Salon",
      category: "MOBILE APPLICATION",
      description:
        "Luxury beauty service management with integrated booking and inventory. Streamlining the high-end salon experience through automation.",
      tags: ["iOS / Android", "Real-time Booking"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#be185d" width="20" height="20"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2zm0 3a7 7 0 0 0-7 7c0 2.414 1.223 4.542 3.08 5.792a.5.5 0 0 0 .615-.058l2.541-2.541a1 1 0 0 1 1.414 0l2.541 2.541a.5.5 0 0 0 .615.058A6.984 6.984 0 0 0 19 12a7 7 0 0 0-7-7z"/></svg>
      ),
      iconBg: "#fdf2f8"
    },
    {
      image: chsImg,
      title: "CHS App",
      category: "ENTERPRISE PLATFORM",
      description:
        "Enterprise-grade community management and safety reporting platform. High-security data architecture designed for local government and gated communities.",
      tags: ["Table UI", "Incident Tracking"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#1e3a8a" width="20" height="20"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      ),
      iconBg: "#f0f4f8"
    },
    {
      image: ratlamiImg,
      title: "Ratlami Teekha",
      category: "E-COMMERCE SOLUTION",
      description:
        "High-performance digital storefront for authentic regional snacks. End-to-end e-commerce integration with complex logistics tracking.",
      tags: ["Web Store", "Payment Integration"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4f46e5" width="20" height="20"><path d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
      ),
      iconBg: "#eef2ff"
    },
  ];

  return (
    <>
      <div className="portfolio-page">
        {/* Hero Section */}
        <section className="portfolio-hero">
          <span className="portfolio-badge">CASE STUDIES</span>
          <h2>Our Success Stories</h2>
          <p>
            Transforming vision into reality through precision engineering and
            innovative digital solutions. Explore how we've helped enterprises
            scale with premium software.
          </p>
        </section>

        {/* Projects Grid Section */}
        <section className="portfolio-grid">
          {projects.map((project, index) => (
            <div className="portfolio-card" key={index}>
              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
                <button
                  className="case-btn"
                  onClick={() => setShowPopup(true)}
                >
                  View Case Study
                </button>
              </div>

              <div className="portfolio-content">
                <div className="card-header-row">
                  <div className="project-title-block">
                    <div className="project-icon-box" style={{ backgroundColor: project.iconBg }}>
                      {project.icon}
                    </div>
                    <div className="title-cat-group">
                      <h3>{project.title}</h3>
                      <span className="project-category">{project.category}</span>
                    </div>
                  </div>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="portfolio-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag-capsule">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Process Section */}
        <section className="process-section">
          <h2>How We Deliver Excellence</h2>
          <p className="process-subtitle">
            A meticulous approach to every project, ensuring precision at every stage of the lifecycle.
          </p>

          <div className="timeline-container">
            <div className="timeline-line"></div>

            <div className="process-grid">
              {[
                {
                  title: "Research",
                  desc: "Deep dive into market dynamics and user needs.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  )
                },
                {
                  title: "Design",
                  desc: "Crafting intuitive, high-fidelity user experiences.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.03345 19.1749 5.0927 19.4307 5.01188 19.6631C4.8456 20.1407 4.75 20.6622 4.75 21.2C4.75 21.6418 5.10822 22 5.55 22H12Z"></path><circle cx="7.5" cy="10.5" r="1.5"></circle><circle cx="11.5" cy="7.5" r="1.5"></circle><circle cx="16.5" cy="9.5" r="1.5"></circle></svg>
                  )
                },
                {
                  title: "Development",
                  desc: "Building scalable, performance-first architectures.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                  )
                },
                {
                  title: "Quality Assurance",
                  desc: "Rigorous testing to ensure flawless delivery.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
                  )
                }
              ].map((item, index) => (
                <div className="process-card" key={index}>
                  <div className="icon-wrapper">
                    <div className="process-icon">{item.icon}</div>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="portfolio-cta">
          <div className="cta-box">
            <h2>Have a Vision in Mind?</h2>
            <p>
              Let's turn your idea into the next success story. Our team of
              experts is ready to engineer your digital future.
            </p>
            <div className="cta-buttons">
              <button className="start-btn" onClick={() => setShowPopup(true)}>
                Start a Project
              </button>
              <button 
                className="case-study-btn" 
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                View Case Studies
              </button>
            </div>
          </div>
        </section>

        {/* Contact Popup Modal */}
        <ContactPopup
          isOpen={showPopup}
          onClose={() => setShowPopup(false)}
        />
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

      <Footer />
    </>
  );
};

export default Portfolio;