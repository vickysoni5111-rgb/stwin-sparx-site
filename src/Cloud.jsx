import React, { useState } from 'react';
import './cloud.css';
import Footer from './Footer';
import ContactForm from './ContactForm';

const Cloud = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="cloud-page">
      
      {/* 1. HERO SECTION (As seen in image_35774b.png) */}
      <section className="cloud-hero">
        <div className="hero-content">
          <div className="badge">
            <span className="badge-dot">•</span> DevOps Excellence
          </div>
          
          <h1>
            Enterprise-Grade <br />
            <span>Cloud Orchestration</span>
          </h1>
          
          <p>
            Scale your digital ecosystem with confidence. We engineer resilient, 
            automated infrastructure that empowers your engineering teams to ship 
            faster and sleep better.
          </p>
          
          <div className="cta-group">
            <button className="btn-primary" onClick={() => setShowForm(true)}>
              View Solutions <span className="arrow">→</span>
            </button>
            <button className="btn-secondary" onClick={() => setShowForm(true)}>
              Technical Specs
            </button>
          </div>
        </div>
        
        <div className="hero-image">
          <img 
            src="/Cloud Services image.png" 
            alt="Infrastructure Visualization" 
          />
        </div>
      </section>

      {/* 2. CORE CAPABILITIES SECTION (As seen in image_355d24.png) */}
      <section className="cloud-capabilities">
        <div className="section-title-wrapper">
          <h2>Core Capabilities</h2>
          <div className="title-underline"></div>
        </div>

        <div className="capabilities-grid">
          {[
            {
              icon: 'cloud_queue',
              title: 'Scalable Infrastructure',
              desc: 'Elastic, auto-scaling clusters designed to handle traffic surges without performance degradation.',
              variant: 'pink'
            },
            {
              icon: 'all_inclusive',
              title: 'Automated CI/CD',
              desc: 'Streamlined pipelines that automate testing and deployment, reducing manual errors by 90%.',
              variant: 'light-pink'
            },
            {
              icon: 'shield',
              title: 'Cloud Security',
              desc: 'Zero-trust architecture and automated compliance auditing integrated directly into your stack.',
              variant: 'crimson'
            },
            {
              icon: 'hourglass_empty',
              title: '24/7 SRE Support',
              desc: 'Dedicated Site Reliability Engineers ensuring 99.99% uptime and proactive system monitoring.',
              variant: 'soft-rose'
            }
          ].map((item, index) => (
            <div key={index} className={`cap-box card-${item.variant}`}>
              <div className="icon-container">
                <span className="material-icons">{item.icon}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TECHNOLOGY STACK BANNER (As seen in image_355cc4.png) */}
      <section className="tech-stack-banner">
        <p className="tech-subtitle">POWERING INDUSTRY LEADERS WITH ELITE TECHNOLOGIES</p>
        <div className="logo-row">
          <div className="logo-item"><span className="material-icons">cloud</span> AWS</div>
          <div className="logo-item"><span className="material-icons">filter_tilt_shift</span> Google Cloud</div>
          <div className="logo-item"><span className="material-icons">layers</span> Azure</div>
          <div className="logo-item"><span className="material-icons">hub</span> Kubernetes</div>
          <div className="logo-item"><span className="material-icons">architecture</span> Terraform</div>
          <div className="logo-item"><span className="material-icons">token</span> Docker</div>
        </div>
      </section>

      {/* Popup Modal Box */}
      {showForm && (
        <div className="popup-overlay">
          <div className="popup-container">
            <button className="close-popup" onClick={() => setShowForm(false)}>×</button>
            <ContactForm />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Cloud;