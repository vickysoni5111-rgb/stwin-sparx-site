import React, { useRef, useState } from "react";
import "./SoftwareHome.css";
import appImage from "./assets/Software Development image.png"; // Dynamic app.png path assigned by you
import Footer from "./Footer";
import ContactPopup from "./ContactForm";
import appImage1 from "./assets/app1.png";

// Icons for Core Technology Stack (Image: image_97f675.png layout)
import { FaReact, FaNodeJs, FaPython, FaAws } from "react-icons/fa";
import { SiPostgresql, SiTypescript, SiDocker, SiKubernetes } from "react-icons/si";

const SoftwareHome = () => {
  const techStackRef = useRef(null);
  const [showPopup, setShowPopup] = useState(false);

  // Smooth scroll logic triggered by "View Tech Stack" button
  const handleScrollToTech = () => {
    techStackRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="software-page-layout">
      
      {/* SECTION 1: HERO CONTAINER (Layout: image_97f5c2.png) */}
      <section className="softhome-hero-section">
        <div className="softhome-hero-left">
          <span className="service-excel-badge">SERVICE EXCELLENCE</span>
          <h1 className="softhome-main-heading">
            Tailored Software <br />
            Solutions for Enterprise <br />
            Excellence
          </h1>
          <p className="softhome-hero-subtext">
            We engineer scalable, secure software ecosystems designed to solve complex 
            business challenges. From legacy modernization to cloud-native innovation, 
            we deliver the precision your transformation demands.
          </p>
          <div className="softhome-hero-actions">
            {/* Opens Contact Popup on Click */}
            <button className="btn-crimson-strategy" onClick={() => setShowPopup(true)}>
              Book a Strategy Call
            </button>
            {/* Scrolls down smoothly to Tech Stack Section */}
            <button className="btn-outline-tech" onClick={handleScrollToTech}>
              View Tech Stack
            </button>
          </div>
        </div>

        <div className="softhome-hero-right">
          <div className="image-viewport-wrapper">
            <img 
              src={appImage} 
              alt="STWIN SPARX Tailored Software Solutions Showcase" 
              className="softhome-mockup-img"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: CORE CAPABILITIES (Layout: image_97f5fe.png) */}
      <section className="softhome-capabilities-section">
        <div className="section-header-center">
          <h2>Core Capabilities</h2>
          <p>
            Precision-engineered solutions powered by deep technical expertise and industry-standard security protocols.
          </p>
        </div>

        <div className="softhome-caps-grid">
          {/* Card 1 */}
          <div className="softhome-cap-card">
            <div className="cap-badge-icon badge-pink-light">
              <span className="node-icon-dot">▲</span>
            </div>
            <h3>Enterprise-Grade Engineering</h3>
            <p>Robust, scalable architectures designed for long-term viability and high-concurrency environments.</p>
          </div>

          {/* Card 2 */}
          <div className="softhome-cap-card">
            <div className="cap-badge-icon badge-pink-mid">
              <span className="node-icon-dot">◑</span>
            </div>
            <h3>AI-Powered Automation</h3>
            <p>Integrating LLMs and intelligent agents into your workflow to drive unprecedented operational efficiency.</p>
          </div>

          {/* Card 3 */}
          <div className="softhome-cap-card">
            <div className="cap-badge-icon badge-pink-dark">
              <span className="node-icon-dot">🛡️</span>
            </div>
            <h3>Secure & Compliant</h3>
            <p>Security-first mindset adhering to GDPR, SOC2, and HIPAA standards from the first line of code.</p>
          </div>

          {/* Card 4 */}
          <div className="softhome-cap-card">
            <div className="cap-badge-icon badge-pink-alt">
              <span className="node-icon-dot">☁️</span>
            </div>
            <h3>Scalable Cloud-Native</h3>
            <p>Modern microservices and containerization strategies using Docker and Kubernetes for seamless scaling.</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: PRECISION-DRIVEN PROCESS TIMELINE (Layout: image_97f639.png) */}
      <section className="softhome-process-section">
        <div className="process-layout-split">
          <div className="process-split-left">
            <h2>Precision-Driven Process</h2>
            <p className="process-intro-text">
              Our systematic approach ensures every project is delivered on time, within scope, and at the highest quality.
            </p>

            <div className="process-visual-container">
              <div className="corporate-team-glass-frame">
                <div className="team-meeting-placeholder-bg">
                  <img 
                    src={appImage1} 
                    alt="Process Timeline Presentation" 
                    style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} 
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="process-split-right">
            <div className="timeline-v-line"></div>

            {/* Step 1 */}
            <div className="timeline-node-item">
              <div className="step-number-bullet">1</div>
              <div className="step-detail-content">
                <h4>Discovery</h4>
                <p>In-depth technical analysis and stakeholder alignment to map out your product roadmap and KPIs.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="timeline-node-item">
              <div className="step-number-bullet">2</div>
              <div className="step-detail-content">
                <h4 className="color-crimson-txt">Design</h4>
                <p>High-fidelity UI/UX prototyping and architecture planning to ensure intuitive user journeys and system reliability.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="timeline-node-item">
              <div className="step-number-bullet">3</div>
              <div className="step-detail-content">
                <h4>Engineering</h4>
                <p>Agile development cycles with continuous integration and deployment (CI/CD) pipelines.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="timeline-node-item">
              <div className="step-number-bullet">4</div>
              <div className="step-detail-content">
                <h4>Testing</h4>
                <p>Rigorous automated and manual QA, including penetration testing and performance benchmarking.</p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="timeline-node-item">
              <div className="step-number-bullet">5</div>
              <div className="step-detail-content">
                <h4>Deployment</h4>
                <p>Zero-downtime deployment and ongoing proactive maintenance to keep your ecosystem at peak performance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CORE TECHNOLOGY STACK (Layout: image_97f675.png with targeted ref) */}
      <section className="softhome-techstack-dark-section" ref={techStackRef}>
        <div className="tech-matrix-grid-bg-lines"></div>
        <div className="section-header-center color-white-head">
          <h2>Core Technology Stack</h2>
          <p>We leverage the most advanced, stable technologies to build future-proof digital assets.</p>
        </div>

        <div className="tech-matrix-quad-box">
          <div className="tech-glass-box-item">
            <FaReact className="tech-box-svg" />
            <span>React</span>
          </div>
          <div className="tech-glass-box-item">
            <FaNodeJs className="tech-box-svg" />
            <span>Node.js</span>
          </div>
          <div className="tech-glass-box-item">
            <FaPython className="tech-box-svg" />
            <span>Python</span>
          </div>
          <div className="tech-glass-box-item">
            <FaAws className="tech-box-svg" />
            <span>AWS</span>
          </div>
          <div className="tech-glass-box-item">
            <SiPostgresql className="tech-box-svg" />
            <span>PostgreSQL</span>
          </div>
          <div className="tech-glass-box-item">
            <SiTypescript className="tech-box-svg" />
            <span>TypeScript</span>
          </div>
          <div className="tech-glass-box-item">
            <SiDocker className="tech-box-svg" />
            <span>Docker</span>
          </div>
          <div className="tech-glass-box-item">
            <SiKubernetes className="tech-box-svg" />
            <span>Kubernetes</span>
          </div>
        </div>
      </section>

      {/* SECTION 5: TRANSFORM DIGITAL ECOSYSTEM CTA (Layout: image_97f93f.png) */}
      <section className="softhome-final-cta-section">
        <div className="cta-rounded-blue-card">
          <h2>Ready to Transform Your Digital Ecosystem?</h2>
          <p>
            Join the ranks of leading enterprises that trust STWIN SPARX to power their mission-critical applications.
          </p>
          {/* Action button triggers exact Contact Popup Modal form view layout state */}
          <button className="btn-cta-discovery-action" onClick={() => setShowPopup(true)}>
            Schedule Discovery Call
          </button>
        </div>
      </section>

      {/* EXACT INTEGRATED CONTACT POPUP OVERLAY SYSTEM */}
      <ContactPopup 
        isOpen={showPopup} 
        onClose={() => setShowPopup(false)} 
      />
      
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

export default SoftwareHome;