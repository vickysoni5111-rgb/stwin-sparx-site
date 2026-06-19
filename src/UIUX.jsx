import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UIUX.css";
import Footer from "./Footer";
import ContactPopup from "./ContactForm.jsx";

import uiuxHeroImg from "./assets/UIUX Design image1.png";
import animatedComputer from "./assets/animatedcomputer.png";

const UIUX = () => {
  const [activeStep, setActiveStep] = useState(2);
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const frameworkSteps = [
    {
      id: 1,
      num: "01",
      title: "Discovery",
      desc: "Stakeholder interviews, user personas, and requirement gathering.",
    },
    {
      id: 2,
      num: "02",
      title: "Wireframing",
      desc: "Low-fidelity structural blueprints focused on UX logic and hierarchy.",
    },
    {
      id: 3,
      num: "03",
      title: "Visual Design",
      desc: "Crafting the UI aesthetic, typography, and atomic component systems.",
    },
    {
      id: 4,
      num: "04",
      title: "Usability Testing",
      desc: "Real-world user validation and iterative refinement loops.",
    },
    {
      id: 5,
      num: "05",
      title: "Handover",
      desc: "Comprehensive asset delivery and developer support documentation.",
    },
  ];

  return (
    <>
      <div className="uiux-page-wrapper">
        <div className="uiux-main-content">
          <section className="uiux-hero">
            <div className="hero-container">
              <div className="hero-left">
                <div className="badge">
                  <span className="material-symbols-outlined icon-badge">
                    design_services
                  </span>
                  Expertise in UI/UX
                </div>

                <h1>
                  Human-Centered Design for <span>Next-Gen</span> Interfaces
                </h1>

                <p>
                  We craft intuitive, accessible, and high-conversion digital
                  experiences that bridge the gap between complex technology and
                  human emotion.
                </p>

                <div className="hero-actions">
                  <button
                    className="btn-primary"
                    onClick={() => setShowPopup(true)}
                  >
                    Start a Project
                  </button>

                  <button
                    className="btn-secondary"
                    onClick={() => navigate("/portfolio")}
                  >
                    View Our Portfolio
                  </button>
                </div>
              </div>

              <div className="hero-right">
                <div className="image-wrapper">
                  <img
                    src={uiuxHeroImg}
                    alt="UI/UX design hero illustration"
                    className="floating-hero-img"
                  />
                  <div className="hero-glow-layer"></div>
                </div>
              </div>
            </div>
          </section>

          <section className="ecosystem-section">
            <div className="container">
              <h2 className="section-title">Our Design Ecosystem</h2>
              <div className="title-underline"></div>

              <div className="ecosystem-grid">
                <div className="ecosystem-card border-blue">
                  <div className="card-icon icon-bg-blue">
                    <span className="material-symbols-outlined">psychology</span>
                  </div>
                  <h3>User Research</h3>
                  <p>
                    Deep behavioral insights and market analysis to understand
                    the "why" behind the user.
                  </p>
                </div>

                <div className="ecosystem-card border-pink">
                  <div className="card-icon icon-bg-pink">
                    <span className="material-symbols-outlined">
                      account_tree
                    </span>
                  </div>
                  <h3>Information Architecture</h3>
                  <p>
                    Scalable content structures and user flows that simplify
                    complex data navigation.
                  </p>
                </div>

                <div className="ecosystem-card border-blue">
                  <div className="card-icon icon-bg-blue">
                    <span className="material-symbols-outlined">
                      auto_awesome
                    </span>
                  </div>
                  <h3>Visual Identity</h3>
                  <p>
                    Precision-engineered design systems and brand consistency
                    across all touchpoints.
                  </p>
                </div>

                <div className="ecosystem-card border-pink">
                  <div className="card-icon icon-bg-pink">
                    <span className="material-symbols-outlined">web_asset</span>
                  </div>
                  <h3>Interactive Prototyping</h3>
                  <p>
                    High-fidelity motion and functional logic validation before
                    a single line of code is written.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="framework-section">
            <div className="container">
              <h2 className="section-title">The Sparx Design Framework</h2>
              <p className="section-subtitle">
                A rigorous 5-step engineering approach to creative problem solving.
              </p>

              <div className="framework-timeline">
                {frameworkSteps.map((step) => (
                  <div
                    key={step.id}
                    className={`timeline-item ${
                      activeStep === step.id ? "active-step" : ""
                    }`}
                    onClick={() => setActiveStep(step.id)}
                  >
                    <div className="step-number">{step.num}</div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="why-design-section">
            <div className="container">
              <div className="why-design-wrapper">
                <div className="why-design-left">
                  <h2>Why Design Matters</h2>
                  <p className="main-desc">
                    Great design isn't just about aesthetics; it's a critical
                    business driver that yields measurable ROI and fosters
                    long-term brand loyalty.
                  </p>

                  <div className="stats-row">
                    <div className="stat-card">
                      <h3>40%</h3>
                      <p>Increased Conversion</p>
                    </div>

                    <div className="stat-card">
                      <h3>95%</h3>
                      <p>User Satisfaction</p>
                    </div>
                  </div>
                </div>

                <div className="why-design-right">
                  <div className="computer-mockup-wrap">
                    <img
                      src={animatedComputer}
                      alt="Animated computer mockup"
                      className="floating-computer-img"
                    />
                    <div className="neon-backlight"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="uiux-cta">
            <div className="cta-container">
              <h2>Ready to transform your user experience?</h2>
              <p>
                Join forward-thinking companies that leverage design as their
                competitive edge. Let's build something remarkable together.
              </p>

              <button className="btn-cta" onClick={() => setShowPopup(true)}>
                Book a Design Consultation
              </button>
            </div>
          </section>
        </div>

        <div className="uiux-footer-container">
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
      </div>

      <ContactPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
    </>
  );
};

export default UIUX;