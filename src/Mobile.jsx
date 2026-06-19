
// import React, { useRef, useState } from "react";
// import "./Mobile.css";
// import Footer from "./Footer";

// // Asset paths - Fixed typos and removed duplicates
// import phoneImage from "./assets/phone.png";
// import mobile2Image from "./assets/mobile2..png";
// import mobile3Image from "./assets/mobile3.png";
// import secureImage from "./assets/secure.png"; // Added as requested
// import menTestimonialImg from "./assets/men.png";

// // Unified Form Popup Overlay
// import ContactPopup from "./ContactForm";

// // Icons matching the reference layout icons
// import { FaSwift, FaAndroid, FaReact, FaAws } from "react-icons/fa";
// import { SiKotlin, SiFlutter, SiFirebase } from "react-icons/si";
// import { MdTrendingUp, MdPersonPin, MdVerifiedUser } from "react-icons/md";
// import { BsGrid3X3GapFill, BsLayersHalf } from "react-icons/bs";

// const Mobile = () => {
//   const mobileTechRef = useRef(null);
//   const [showPopup, setShowPopup] = useState(false);

//   return (
//     <div className="mobile-page-layout">
      
//       {/* SECTION 1: HERO VIEW CONTAINER */}
//       <section className="mobile-hero-section">
//         <div className="mobile-hero-left">
//           <span className="native-badge">
//             <span className="smartphone-icon">📱</span> Enterprise Mobility
//           </span>
//           <h1 className="mobile-main-heading">
//             Next-Gen Mobile Solutions for Global Enterprises
//           </h1>
//           <p className="mobile-hero-subtext">
//             We build scalable, high-performance iOS and Android applications designed to drive engagement and business growth.
//           </p>
//           <div className="mobile-hero-actions">
//             <button className="btn-crimson-action" onClick={() => setShowPopup(true)}>
//               Consult Our Experts
//             </button>
//             <button className="btn-outline-action">
//               View Portfolio
//             </button>
//           </div>
//         </div>

//         <div className="mobile-hero-right">
//           <div className="phone-wrapper-viewport">
//             <img 
//               src={phoneImage} 
//               alt="Next-Gen Mobile Showcase" 
//               className="phone-primary-asset"
//             />
//           </div>
//         </div>
//       </section>

//       {/* SECTION 2: CORE ENGINEERING CAPABILITIES */}
//       <section className="mobile-capabilities-sec">
//         <div className="section-header-center">
//           <h2>Core Engineering Capabilities</h2>
//           <p>Leveraging platform-specific features to create seamless experiences across every screen.</p>
//         </div>

//         <div className="capabilities-triple-container">
//           <div className="capability-premium-card">
//             <div className="cap-icon-box ios-navy-bg">
//               <BsGrid3X3GapFill />
//             </div>
//             <h3>iOS Development</h3>
//             <p>Native Swift & Objective-C excellence for the premium Apple ecosystem, focusing on refined UX and performance.</p>
//           </div>

//           <div className="capability-premium-card">
//             <div className="cap-icon-box android-crimson-bg">
//               <FaAndroid />
//             </div>
//             <h3>Android Development</h3>
//             <p>Powerful Kotlin-based enterprise apps optimized for massive scale, diverse hardware, and global reach.</p>
//           </div>

//           <div className="capability-premium-card">
//             <div className="cap-icon-box cross-purple-bg">
//               <BsLayersHalf />
//             </div>
//             <h3>Cross-Platform</h3>
//             <p>High-performance Flutter and React Native solutions that maintain native quality with shared codebases.</p>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 3: WHY CHOOSE OUR MOBILE EXPERTISE (With Dynamic Mosaic Grid) */}
//       <section className="mobile-why-choose-sec">
//         <div className="why-choose-grid">
          
//           {/* Asymmetric Image Grid Collage using separate unique files */}
//           <div className="collage-left-visual-matrix">
//             <div className="collage-column-stream">
//               <img src={ phoneImage} alt="Dashboard UI View" className="matrix-img long-tile" />
//               <img src={mobile3Image} alt="App Interface Focus" className="matrix-img short-tile" />
//             </div>
//             <div className="collage-column-stream dynamic-offset">
//               <img src={secureImage} alt="Enterprise App Security" className="matrix-img short-tile" />
//               <img src={mobile2Image} alt="Analytics Screen Flow" className="matrix-img long-tile" />
//             </div>
//           </div>

//           {/* Core values right content */}
//           <div className="why-choose-right-content">
//             <h2>Why Choose Our Mobile Expertise</h2>
            
//             <div className="value-points-stack">
//               <div className="value-row-item">
//                 <div className="val-icon-circle crimson-bg-icon"><MdTrendingUp /></div>
//                 <div className="val-text-block">
//                   <h4>Measurable ROI</h4>
//                   <p>We prioritize conversion funnels and user retention metrics to ensure your mobile investment delivers tangible business results.</p>
//                 </div>
//               </div>

//               <div className="value-row-item">
//                 <div className="val-icon-circle navy-bg-icon"><MdPersonPin /></div>
//                 <div className="val-text-block">
//                   <h4>User-Centric UX</h4>
//                   <p>Our human-centered design approach creates intuitive journeys that reduce friction and maximize user delight.</p>
//                 </div>
//               </div>

//               <div className="value-row-item">
//                 <div className="val-icon-circle deep-dark-bg-icon"><MdVerifiedUser /></div>
//                 <div className="val-text-block">
//                   <h4>Robust Security</h4>
//                   <p>Enterprise-grade encryption and rigorous compliance standards protect your data and build user trust.</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 4: OUR TECH STACK */}
//       <section className="mobile-techstack-section" ref={mobileTechRef}>
//         <div className="tech-stack-inner-wrap">
//           <div className="tech-stack-left-heading">
//             <h2>Our Tech Stack</h2>
//             <p>We utilize industry-leading technologies to build fast, secure, and future-proof mobile applications.</p>
//           </div>

//           <div className="mobile-tech-matrix-grid">
//             <div className="m-tech-box"><FaSwift className="m-svg" /><span>Swift</span></div>
//             <div className="m-tech-box"><SiKotlin className="m-svg" /><span>Kotlin</span></div>
//             <div className="m-tech-box"><FaReact className="m-svg" /><span>React Native</span></div>
//             <div className="m-tech-box"><SiFlutter className="m-svg" /><span>Flutter</span></div>
//             <div className="m-tech-box"><SiFirebase className="m-svg" /><span>Firebase</span></div>
//             <div className="m-tech-box"><FaAws className="m-svg" /><span>AWS</span></div>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 5: EXECUTION BLUEPRINT */}
//       <section className="mobile-blueprint-section">
//         <div className="section-header-center">
//           <h2>Execution Blueprint</h2>
//           <p>A systematic approach from concept to global deployment.</p>
//         </div>

//         <div className="blueprint-timeline-wrapper">
//           <div className="timeline-horizontal-line"></div>
          
//           <div className="blueprint-node">
//             <div className="node-circle-num">01</div>
//             <h3>Discovery</h3>
//             <p>Analyzing market fit and technical feasibility.</p>
//           </div>

//           <div className="blueprint-node">
//             <div className="node-circle-num">02</div>
//             <h3>UI/UX Design</h3>
//             <p>Crafting wireframes and high-fidelity prototypes.</p>
//           </div>

//           <div className="blueprint-node">
//             <div className="node-circle-num">03</div>
//             <h3>Engineering</h3>
//             <p>Robust coding with agile sprints.</p>
//           </div>

//           <div className="blueprint-node">
//             <div className="node-circle-num">04</div>
//             <h3>QA & Testing</h3>
//             <p>Comprehensive bug-squashing and optimization.</p>
//           </div>

//           <div className="blueprint-node node-active-crimson">
//             <div className="node-circle-num high-crimson">05</div>
//             <h3>Deployment</h3>
//             <p>Store submission and global rollout.</p>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 6: PREMIUM TESTIMONIAL */}
//       <section className="mobile-testimonial-premium-section">
//         <div className="testimonial-card-frame">
//           <div className="quote-mark-icon-right">””</div>
          
//           <div className="user-avatar-centered">
//             <img src={menTestimonialImg} alt="Alexander Sterling" />
//           </div>

//           <p className="testimonial-core-quote">
//             "The engineering team at STWIN SPARX delivered a mobile solution that literally transformed our business. 
//             We saw a 3x increase in user engagement within the first quarter post-launch. Their precision and attention 
//             to native performance is unmatched."
//           </p>
          
//           <div className="testimonial-user-credentials">
//             <h4>Alexander Sterling</h4>
//             <span>CTO, Global FinTech Solutions</span>
//           </div>
//         </div>
//       </section>

//       {/* SECTION 7: CALL TO ACTION */}
//       <section className="mobile-cta-bottom-block">
//         <h2>Ready to Build Your Mobile Masterpiece?</h2>
//         <p>Join hundreds of global enterprises who trust STWIN SPARX for their mission-critical mobile engineering.</p>
//         <button className="btn-crimson-action-large" onClick={() => setShowPopup(true)}>
//           Book a Consultation
//         </button>
//       </section>

//       <ContactPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
//       <Footer />
//     </div>
//   );
// };

// export default Mobile;
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom"; // Navigation hook imported
import "./Mobile.css";
import Footer from "./Footer";

// Asset paths
import phoneImage from "./assets/phone.png";
import mobile2Image from "./assets/mobile2..png"; 
import mobile3Image from "./assets/mobile3.png";
import secureImage from "./assets/secure.png"; 
import menTestimonialImg from "./assets/men.png";

// Unified Form Popup Overlay
import ContactPopup from "./ContactForm";

// Icons matching the reference layout icons
import { FaSwift, FaAndroid, FaReact, FaAws } from "react-icons/fa";
import { SiKotlin, SiFlutter, SiFirebase } from "react-icons/si";
import { MdTrendingUp, MdPersonPin, MdVerifiedUser } from "react-icons/md";
import { BsGrid3X3GapFill, BsLayersHalf } from "react-icons/bs";

const Mobile = () => {
  const mobileTechRef = useRef(null);
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate(); // Hook initialized

  return (
    <div className="mobile-page-layout">
      
      {/* SECTION 1: HERO VIEW CONTAINER */}
      <section className="mobile-hero-section">
        <div className="mobile-hero-left">
          <span className="native-badge">
            <span className="smartphone-icon">📱</span> Enterprise Mobility
          </span>
          <h1 className="mobile-main-heading">
            Next-Gen Mobile Solutions for Global Enterprises
          </h1>
          <p className="mobile-hero-subtext">
            We build scalable, high-performance iOS and Android applications designed to drive engagement and business growth.
          </p>
          <div className="mobile-hero-actions">
            <button className="btn-crimson-action" onClick={() => setShowPopup(true)}>
              Consult Our Experts
            </button>
            {/* Added navigate to profile route */}
            <button className="btn-outline-action" onClick={() => navigate("/profile")}>
              View Portfolio
            </button>
          </div>
        </div>

        <div className="mobile-hero-right">
          <div className="phone-wrapper-viewport">
            <img 
              src={phoneImage} 
              alt="Next-Gen Mobile Showcase" 
              className="phone-primary-asset"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: CORE ENGINEERING CAPABILITIES */}
      <section className="mobile-capabilities-sec">
        <div className="section-header-center">
          <h2>Core Engineering Capabilities</h2>
          <p>Leveraging platform-specific features to create seamless experiences across every screen.</p>
        </div>

        <div className="capabilities-triple-container">
          <div className="capability-premium-card">
            <div className="cap-icon-box ios-navy-bg">
              <BsGrid3X3GapFill />
            </div>
            <h3>iOS Development</h3>
            <p>Native Swift & Objective-C excellence for the premium Apple ecosystem, focusing on refined UX and performance.</p>
          </div>

          <div className="capability-premium-card">
            <div className="cap-icon-box android-crimson-bg">
              <FaAndroid />
            </div>
            <h3>Android Development</h3>
            <p>Powerful Kotlin-based enterprise apps optimized for massive scale, diverse hardware, and global reach.</p>
          </div>

          <div className="capability-premium-card">
            <div className="cap-icon-box cross-purple-bg">
              <BsLayersHalf />
            </div>
            <h3>Cross-Platform</h3>
            <p>High-performance Flutter and React Native solutions that maintain native quality with shared codebases.</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY CHOOSE OUR MOBILE EXPERTISE */}
      <section className="mobile-why-choose-sec">
        <div className="why-choose-grid">
          
          <div className="collage-left-visual-matrix">
            <div className="collage-column-stream">
              <img src={phoneImage} alt="Dashboard UI View" className="matrix-img long-tile" />
              <img src={mobile3Image} alt="App Interface Focus" className="matrix-img short-tile" />
            </div>
            <div className="collage-column-stream dynamic-offset">
              <img src={secureImage} alt="Enterprise App Security" className="matrix-img short-tile" />
              <img src={mobile2Image} alt="Analytics Screen Flow" className="matrix-img long-tile" />
            </div>
          </div>

          <div className="why-choose-right-content">
            <h2>Why Choose Our Mobile Expertise</h2>
            
            <div className="value-points-stack">
              <div className="value-row-item">
                <div className="val-icon-circle crimson-bg-icon"><MdTrendingUp /></div>
                <div className="val-text-block">
                  <h4>Measurable ROI</h4>
                  <p>We prioritize conversion funnels and user retention metrics to ensure your mobile investment delivers tangible business results.</p>
                </div>
              </div>

              <div className="value-row-item">
                <div className="val-icon-circle navy-bg-icon"><MdPersonPin /></div>
                <div className="val-text-block">
                  <h4>User-Centric UX</h4>
                  <p>Our human-centered design approach creates intuitive journeys that reduce friction and maximize user delight.</p>
                </div>
              </div>

              <div className="value-row-item">
                <div className="val-icon-circle deep-dark-bg-icon"><MdVerifiedUser /></div>
                <div className="val-text-block">
                  <h4>Robust Security</h4>
                  <p>Enterprise-grade encryption and rigorous compliance standards protect your data and build user trust.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR TECH STACK */}
      <section className="mobile-techstack-section" ref={mobileTechRef}>
        <div className="tech-stack-inner-wrap">
          <div className="tech-stack-left-heading">
            <h2>Our Tech Stack</h2>
            <p>We utilize industry-leading technologies to build fast, secure, and future-proof mobile applications.</p>
          </div>

          <div className="mobile-tech-matrix-grid">
            <div className="m-tech-box"><FaSwift className="m-svg" /><span>Swift</span></div>
            <div className="m-tech-box"><SiKotlin className="m-svg" /><span>Kotlin</span></div>
            <div className="m-tech-box"><FaReact className="m-svg" /><span>React Native</span></div>
            <div className="m-tech-box"><SiFlutter className="m-svg" /><span>Flutter</span></div>
            <div className="m-tech-box"><SiFirebase className="m-svg" /><span>Firebase</span></div>
            <div className="m-tech-box"><FaAws className="m-svg" /><span>AWS</span></div>
          </div>
        </div>
      </section>

      {/* SECTION 5: EXECUTION BLUEPRINT */}
      <section className="mobile-blueprint-section">
        <div className="section-header-center">
          <h2>Execution Blueprint</h2>
          <p>A systematic approach from concept to global deployment.</p>
        </div>

        <div className="blueprint-timeline-wrapper">
          <div className="timeline-horizontal-line"></div>
          
          <div className="blueprint-node">
            <div className="node-circle-num">01</div>
            <h3>Discovery</h3>
            <p>Analyzing market fit and technical feasibility.</p>
          </div>

          <div className="blueprint-node">
            <div className="node-circle-num">02</div>
            <h3>UI/UX Design</h3>
            <p>Crafting wireframes and high-fidelity prototypes.</p>
          </div>

          <div className="blueprint-node">
            <div className="node-circle-num">03</div>
            <h3>Engineering</h3>
            <p>Robust coding with agile sprints.</p>
          </div>

          <div className="blueprint-node">
            <div className="node-circle-num">04</div>
            <h3>QA & Testing</h3>
            <p>Comprehensive bug-squashing and optimization.</p>
          </div>

          <div className="blueprint-node node-active-crimson">
            <div className="node-circle-num high-crimson">05</div>
            <h3>Deployment</h3>
            <p>Store submission and global rollout.</p>
          </div>
        </div>
      </section>

      {/* SECTION 6: PREMIUM TESTIMONIAL */}
      <section className="mobile-testimonial-premium-section">
        <div className="testimonial-card-frame">
          <div className="quote-mark-icon-right">””</div>
          
          <div className="user-avatar-centered">
            <img src={menTestimonialImg} alt="Alexander Sterling" />
          </div>

          <p className="testimonial-core-quote">
            "The engineering team at STWIN SPARX delivered a mobile solution that literally transformed our business. 
            We saw a 3x increase in user engagement within the first quarter post-launch. Their precision and attention 
            to native performance is unmatched."
          </p>
          
          <div className="testimonial-user-credentials">
            <h4>Alexander Sterling</h4>
            <span>CTO, Global FinTech Solutions</span>
          </div>
        </div>
      </section>

      {/* SECTION 7: CALL TO ACTION */}
      <section className="mobile-cta-bottom-block">
        <h2>Ready to Build Your Mobile Masterpiece?</h2>
        <p>Join hundreds of global enterprises who trust STWIN SPARX for their mission-critical mobile engineering.</p>
        <button className="btn-crimson-action-large" onClick={() => setShowPopup(true)}>
          Book a Consultation
        </button>
      </section>

      <ContactPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
      <Footer />
    </div>
  );
};

export default Mobile;