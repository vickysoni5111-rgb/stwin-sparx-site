import React, { useState, useRef } from "react";
import HiringForm from "./HiringForm";
import "./Career.css";
import Footer from "./Footer";
import carrer1 from "./assets/carrer1.png";
import office from "./assets/office.png";
import meeting from "./assets/meeting.png";
import coding from "./assets/coding.png";
import Explore from "./Explore";

const Career = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedJob, setSelectedJob] = useState(1);
  const [isHiringOpen, setIsHiringOpen] = useState(false); // Popup State
  const fileInputRef = useRef(null);

  const jobs = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      type: "REMOTE",
      salary: "$140k - $190k",
      meta: "Full-time",
      metaIcon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
      ),
      department: "Engineering"
    },
    {
      id: 2,
      title: "AI Research Engineer",
      type: "HYBRID",
      salary: "$160k - $220k",
      meta: "Palo Alto, CA",
      metaIcon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
      ),
      department: "Research"
    },
    {
      id: 3,
      title: "UI/UX Designer",
      type: "REMOTE",
      salary: "$120k - $170k",
      meta: "Product Team",
      metaIcon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.03345 19.1749 5.0927 19.4307 5.01188 19.6631C4.8456 20.1407 4.75 20.6622 4.75 21.2C4.75 21.6418 5.10822 22 5.55 22H12Z"></path><circle cx="7.5" cy="10.5" r="1.5"></circle><circle cx="11.5" cy="7.5" r="1.5"></circle><circle cx="16.5" cy="9.5" r="1.5"></circle></svg>
      ),
      department: "Design"
    }
  ];

  const filteredJobs = activeTab === "All" ? jobs : jobs.filter(job => job.department === activeTab);

  const handleCVClick = () => {
    setIsHiringOpen(true);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      alert(`Selected file: ${file.name}`);
    }
  };

  return (
    <>
      <div className="career-page">
        
        {/* HERO SECTION */}
        <section className="career-hero">
          <div className="hero-container">
            <div className="hero-text-side">
              <div className="hiring-badge">
                <span className="rocket-icon">🚀</span> Hiring for 12+ Global Roles
              </div>
              <h1>Build the Future with <br /><span className="brand-highlight">STWIN SPARX</span></h1>
              <p>
                Empowering global innovation through cutting-edge IT solutions. We're looking for visionary thinkers to join our mission in redefining the digital landscape.
              </p>
              <div className="hero-actions">
                <button className="explore-btn" onClick={() => document.getElementById("jobs-section").scrollIntoView({ behavior: "smooth" })}>
                  Explore Roles <span className="arrow-down">↓</span>
                </button>
               <button
  className="culture-btn"
  onClick={() =>
    document
      .getElementById("tech-ecosystem")
      ?.scrollIntoView({ behavior: "smooth" })
  }
>
  Our Culture
</button>
              </div>
            </div>
            <div className="hero-image-side">
              <div className="main-illustration-wrapper">
                <img src={carrer1} alt="STWIN SPARX Illustration" className="animated-hero-img" />
              </div>
            </div>
          </div>
        </section>

        {/* TECH ECOSYSTEM SECTION */}
        <section className="ecosystem-section"  id="tech-ecosystem">
          <div className="ecosystem-container">
            <div className="ecosystem-info">
              <h2>Our Tech Ecosystem</h2>
              <p>
                At STWIN SPARX, we don't just build software; we architect the digital backbone of tomorrow's industry leaders. Our commitment to excellence is rooted in a culture of relentless innovation and technical precision. We leverage a sophisticated stack of distributed systems and AI-driven workflows to solve complex global challenges.
              </p>
              <p>
                Our digital transformation journey is fueled by a pursuit of peak performance and architectural integrity. We foster an environment where engineers and designers are empowered to experiment, fail fast, and iterate towards perfection. Every line of code at STWIN SPARX is a brick in the foundation of global innovation.
              </p>
            </div>
            <div className="ecosystem-gallery">
              <div className="gallery-left">
                <div className="img-animate-container large-box">
                  <img src={office} alt="Office Environment" />
                </div>
                <div className="img-animate-container code-box">
                  <img src={coding} alt="Coding setup" />
                </div>
              </div>
              <div className="gallery-right">
                <div className="img-animate-container glass-box">
                  <img src={meeting} alt="Team Meeting" />
                </div>
                <div className="img-animate-container floor-box">
                  <img src={office} alt="Tech Floor" /> 
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE VALUES SECTION */}
        <section className="values-section">
          <div className="values-header">
            <h2>Guided by Excellence</h2>
            <p>Our core values are the DNA of STWIN SPARX.</p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon-box icon-pink">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#db0032" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .6 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><line x1="9" y1="18" x2="15" y2="18"></line><line x1="10" y1="22" x2="14" y2="22"></line></svg>
              </div>
              <h3>Innovation First</h3>
              <p>We push the boundaries of what's possible, encouraging a culture where new ideas are nurtured and disruptive thinking is the standard.</p>
            </div>

            <div className="value-card">
              <div className="value-icon-box icon-blue">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1e40af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              </div>
              <h3>Global Growth</h3>
              <p>With a footprint across continents, we offer opportunities that transcend borders, fostering a truly international career path.</p>
            </div>

            <div className="value-card">
              <div className="value-icon-box icon-purple">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <h3>Collaborative Culture</h3>
              <p>Great things are never done by one person. We leverage our collective intelligence to build solutions that outlast any single contribution.</p>
            </div>
          </div>
        </section>

        {/* OPEN OPPORTUNITIES (JOBS) SECTION */}
        <section className="jobs-section" id="jobs-section">
          <div className="jobs-container-header">
            <div className="title-area">
              <h2>Open Opportunities</h2>
              <p>Join a team of world-class innovators.</p>
            </div>
            <div className="tabs-filter">
              {["All", "Engineering", "Design", "Research"].map((dept) => (
                <button
                  key={dept}
                  className={`tab-btn ${activeTab === dept ? "active" : ""}`}
                  onClick={() => setActiveTab(dept)}
                >
                  {dept === "All" ? "All Departments" : dept}
                </button>
              ))}
            </div>
          </div>

          <div className="jobs-list">
            {filteredJobs.map((job) => (
              <div 
                className={`job-row-card ${selectedJob === job.id ? "featured-border" : ""}`} 
                key={job.id}
                onClick={() => setSelectedJob(job.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="job-details-group">
                  <div className="title-badge-row">
                    <h3>{job.title}</h3>
                    <span className={`loc-badge ${job.type.toLowerCase() === "remote" ? "badge-green" : "badge-blue"}`}>
                      {job.type}
                    </span>
                  </div>
                  <div className="job-meta-row">
                    <span className="meta-item text-bold">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                      {job.salary}
                    </span>
                    <span className="meta-item">
                      {job.metaIcon}
                      {job.meta}
                    </span>
                  </div>
                </div>
                <div className="job-action-group">
                  <button 
                    className={`view-pos-btn ${selectedJob === job.id ? "btn-red" : "btn-dark"}`}
                    onClick={(e) => {
                      e.stopPropagation(); 
                      setSelectedJob(job.id);
                      setIsHiringOpen(true); // Popup Open
                    }}
                  >
                    View Position
                  </button>
                </div>
              </div>
            ))}
          </div>

          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".pdf,.doc,.docx" 
            style={{ display: 'none' }} 
          />

          
        </section>

        <section className="community-section">
  <div className="community-banner-box">

    <div className="community-mesh-glow community-glow-1"></div>
    <div className="community-mesh-glow community-glow-2"></div>

    <div className="community-content">
      <h2>Join Our Talent Community</h2>

      <p>
        Don't see the perfect role right now? Stay connected with us and
        be the first to hear about future opportunities that match your skills.
      </p>

      <div className="community-btns">
        <button
          className="community-primary-btn"
          onClick={() => setIsHiringOpen(true)}
        >
          Send Your CV
        </button>

       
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

      <Footer />

      {/* ============================================================
         CRITICAL POPUP FIX: INLINE OVERRIDES TO FORCE CENTER POPUP
      ============================================================ */}
      {isHiringOpen && (
        <div 
          className="hiring-popup-overlay" 
          onClick={() => setIsHiringOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(5, 12, 31, 0.75)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999999,
            padding: "20px"
          }}
        >
          <div 
            className="hiring-popup-content" 
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "850px",
              maxHeight: "85vh",
              backgroundColor: "#ffffff",
              borderRadius: "24px",
              boxShadow: "0 30px 80px rgba(0,0,0,0.4)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden"
            }}
          >
            
            {/* Modal Top Close Trigger Icon */}
            <button 
              className="hiring-modal-close" 
              onClick={() => setIsHiringOpen(false)}
              style={{
                position: "absolute",
                top: "15px",
                right: "20px",
                backgroundColor: "#f3f4f6",
                border: "none",
                fontSize: "26px",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                color: "#1f2937",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1000
              }}
            >
              &times;
            </button>
            
            {/* Scroll Container Area */}
            <div 
              className="hiring-modal-scroll-area"
              style={{
                padding: "30px 20px",
                overflowY: "auto",
                width: "100%"
              }}
            >
              <HiringForm />
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Career;