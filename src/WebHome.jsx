import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WebHome.css";
import webHomeImage from "./assets/webhome.png"; 
import Footer from "./Footer";
// Aapka exact bataya hua custom popup component import kiya
import ContactPopup from "./ContactForm";

// Icons mapping matching your screenshots
import { 
  FaHtml5, 
  FaReact, 
  FaNodeJs 
} from "react-icons/fa";
import { 
  SiTailwindcss, 
  SiNextdotjs, 
  SiVercel 
} from "react-icons/si";

const WebHome = () => {
  const navigate = useNavigate();
  const techStackRef = useRef(null);
  
  // State to manage ContactPopup visibility exactly like your navbar example
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Smooth Scrolling to Tech Stack
  const handleScrollToTech = () => {
    techStackRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="webhome-layout">
      
      {/* 1. HERO SECTION */}
      <section className="webhome-hero-sec">
        <div className="webhome-hero-left">
          <div className="architecture-badge">
            <span className="badge-dot"></span> NEXT-GEN ARCHITECTURE
          </div>
          
          <h1 className="webhome-main-title">
            High-Performance Web <br />
            Solutions for the <br />
            <span className="gradient-highlight">Modern Enterprise</span>
          </h1>
          
          <p className="webhome-hero-desc">
            We engineer lightning-fast, secure, and infinitely scalable digital 
            experiences that convert visitors into loyal customers through technical 
            excellence and precision design.
          </p>
          
          <div className="webhome-hero-cta-btns">
            {/* Click karne par ContactPopup open hoga */}
            <button className="btn-solid-crimson" onClick={() => setIsPopupOpen(true)}>
              Start a Project
            </button>
            <button className="btn-outline-dark" onClick={handleScrollToTech}>
              View Tech Stack
            </button>
          </div>
        </div>

        <div className="webhome-hero-right">
          <div className="premium-image-viewport">
            <img 
              src={webHomeImage} 
              alt="STWIN SPARX Web Solutions Dashboard" 
              className="super-animated-img"
            />
            <div className="dynamic-glow-ring"></div>
            <div className="floating-particle p1"></div>
            <div className="floating-particle p2"></div>
          </div>
        </div>
      </section>

      {/* 2. CORE CAPABILITIES SECTION */}
      <section className="webhome-capabilities-sec">
        <h2 className="core-title">Core Capabilities</h2>
        <div className="crimson-short-bar"></div>
        
        <div className="capabilities-quad-grid">
          <div className="cap-glass-card">
            <div className="cap-icon-box box-blue">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1em" width="1em"><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
            </div>
            <h3>Enterprise Engineering</h3>
            <p>Robust, scalable architectures built for longevity and extreme performance loads.</p>
          </div>

          <div className="cap-glass-card">
            <div className="cap-icon-box box-pink">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1em" width="1em"><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>
            </div>
            <h3>Intuitive UX/UI Design</h3>
            <p>User-centric journeys that blend aesthetic beauty with pixel-perfect functional precision.</p>
          </div>

          <div className="cap-glass-card">
            <div className="cap-icon-box box-cyan">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1em" width="1em"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
            </div>
            <h3>SEO & Performance</h3>
            <p>Optimized Core Web Vitals and SEO-first technical structure to dominate search rankings.</p>
          </div>

          <div className="cap-glass-card">
            <div className="cap-icon-box box-red">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1em" width="1em"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <h3>E-Commerce & CMS</h3>
            <p>Custom storefronts and powerful management systems tailored to your unique business logic.</p>
          </div>
        </div>
      </section>

      {/* 3. TECH STACK SECTION */}
      <section className="webhome-techstack-sec" ref={techStackRef}>
        <h3 className="techstack-mini-title">OUR CORE TECH STACK</h3>
        
        <div className="tech-minimal-row">
          <div className="tech-mono-item">
            <FaHtml5 className="tech-svg-icon html-hover" />
            <span className="tech-label-slug">HTML5</span>
          </div>

          <div className="tech-mono-item">
            <FaReact className="tech-svg-icon react-hover continuous-spin" />
            <span className="tech-label-slug">React</span>
          </div>

          <div className="tech-mono-item">
            <SiTailwindcss className="tech-svg-icon tailwind-hover" />
            <span className="tech-label-slug">Tailwind</span>
          </div>

          <div className="tech-mono-item">
            <SiNextdotjs className="tech-svg-icon next-hover" />
            <span className="tech-label-slug">Next.js</span>
          </div>

          <div className="tech-mono-item">
            <FaNodeJs className="tech-svg-icon node-hover" />
            <span className="tech-label-slug">Node.js</span>
          </div>

          <div className="tech-mono-item">
            <SiVercel className="tech-svg-icon vercel-hover" />
            <span className="tech-label-slug">Vercel</span>
          </div>
        </div>
      </section>

      {/* 4. DEVELOPMENT PROCESS TIMELINE */}
      <section className="webhome-process-sec">
        <h2 className="core-title">Our Development Process</h2>
        <p className="process-lead-text">A meticulous approach from the first line of strategy to the final deploy.</p>
        
        <div className="process-stepper-row">
          <div className="horizontal-connecting-line"></div>
          
          <div className="step-node">
            <div className="node-circle dark-shade">1</div>
            <h4>Discovery</h4>
            <p>We align on goals, audience analysis, and technical requirements to build a roadmap for success.</p>
          </div>

          <div className="step-node">
            <div className="node-circle crimson-shade">2</div>
            <h4>Design & UX</h4>
            <p>Iterative prototyping and high-fidelity UI design focusing on conversion and brand identity.</p>
          </div>

          <div className="step-node">
            <div className="node-circle dark-shade">3</div>
            <h4>Engineering</h4>
            <p>Clean code development using our modern stack, emphasizing modularity and security.</p>
          </div>

          <div className="step-node">
            <div className="node-circle crimson-shade">4</div>
            <h4>Quality Assurance</h4>
            <p>Rigorous cross-device testing, security auditing, and speed optimization cycles.</p>
          </div>

          <div className="step-node">
            <div className="node-circle dark-shade">5</div>
            <h4>Deployment</h4>
            <p>Seamless transition to live environment with ongoing monitoring and support.</p>
          </div>
        </div>
      </section>

      {/* 5. PREMIUM FULL MATRIX CTA SECTION */}
      <section className="webhome-matrix-cta">
        <div className="vertical-matrix-grid-lines"></div>
        <div className="cta-inner-block">
          <h2>Ready to Build Your Digital Masterpiece?</h2>
          <p>
            Join 100+ enterprises who have revolutionized their digital presence with STWIN SPARX. <br />
            Let's create something extraordinary together.
          </p>
          <div className="cta-button-cluster">
            {/* Click karne par ContactPopup open hoga */}
            <button className="cta-btn-crimson" onClick={() => setIsPopupOpen(true)}>
              Book a Consultation
            </button>
            <button className="cta-btn-trans" onClick={() => navigate("/products")}>
              Explore Our Work
            </button>
          </div>
        </div>
      </section>

      {/* 6. EXACT INTEGRATED CONTACT POPUP MATCHING YOUR NAVBAR EXAMPLE */}
      <ContactPopup 
        isOpen={isPopupOpen} 
        onClose={() => setIsPopupOpen(false)} 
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
<Footer/>
    </div>
  );
};

export default WebHome;