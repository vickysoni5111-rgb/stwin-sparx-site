import React, { useState } from 'react';
import './SEO.css';
import Footer from './Footer';
import ContactForm from './ContactForm'; // Import Form

const SEO = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="seo-page">

      {/* Hero Section */}
      <section className="seo-hero">
        <div className="hero-content">
          <div className="badge">
            <span>✔</span> ENTERPRISE SEO EXCELLENCE
          </div>

          <h1>
            Master the Search Landscape with
            <span> Data-Driven </span>
            SEO Strategy
          </h1>

          <p>
            Scale your organic visibility and dominate search results through
            precision-engineered search optimization and behavioral insights.
          </p>

          <div className="cta-group">
            <button
              className="btn-primary"
              onClick={() => setShowForm(true)}
            >
              Get Your Free SEO Audit
            </button>

            <button
              className="btn-secondary"
              onClick={() => setShowForm(true)}
            >
              View Case Studies →
            </button>
          </div>
        </div>

        {/* Home page updated with explicit reference mapping path structure */}
        <div className="hero-image">
          <img src="/seo.png" alt="SEO Strategy Illustration layout on laptop" />
        </div>
      </section>

      {/* Capabilities */}
      <section className="seo-capabilities">
        <h2>Core SEO Capabilities</h2>

        <p className="sub-text">
          Leveraging deep technical expertise and creative strategy to drive
          compounding organic growth.
        </p>

        <div className="grid">
          {[
            {
              icon: 'settings',
              title: 'Technical SEO Audit',
              desc: 'Deep-infrastructure optimization for performance and crawlability.',
              isFeatured: false
            },
            {
              icon: 'vpn_key',
              title: 'Keyword Strategy',
              desc: 'Targeting high-intent search terms to drive qualified traffic.',
              isFeatured: false
            },
            {
              icon: 'architecture',
              title: 'Content Architecture',
              desc: 'Creating SEO-first content that resonates with users and bots.',
              isFeatured: true // Featured highlight borders applied layout matching
            },
            {
              icon: 'link',
              title: 'Link Building',
              desc: 'Building high-authority backlink profiles to boost domain trust.',
              isFeatured: false
            }
          ].map((item, i) => (
            <div key={i} className={`cap-card ${item.isFeatured ? 'featured-card' : ''}`}>
              <span className="material-icons">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Framework */}
      <section className="seo-framework">
        <div className="framework-container">
          <h2>The Sparx SEO Framework</h2>

          <p className="framework-subtitle">
            A strategic approach designed for SaaS leaders who value transparency
            and measurable results.
          </p>

          <div className="stepper">
            {[
              { num: 1, name: 'Discovery', desc: 'Deep audit & current ecosystem mapping.' },
              { num: 2, name: 'Roadmapping', desc: 'Strategic multi-phase execution planning.' },
              { num: 3, name: 'Technical', desc: 'Implementation of core infrastructure fixes.' },
              { num: 4, name: 'Optimization', desc: 'Content alignment & performance tuning.' },
              { num: 5, name: 'Analytics', desc: 'Continuous tracking and scaling success.' }
            ].map((step) => (
              <div key={step.num} className="step">
                <div className="circle">{step.num}</div>
                <h4>{step.name}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="seo-impact">
        <div className="impact-content">
          <h2>Measurable Impact</h2>
          <p>
            We don't just optimize; we drive tangible business growth that shows up in your bottom line.
          </p>
        </div>

        <div className="stats">
          <div className="stats-card">
            <h3>150%+</h3>
            <p>Increase in Organic Traffic</p>
          </div>

          <div className="stats-card">
            <h3>45%</h3>
            <p>Lower Customer Acquisition Cost</p>
          </div>

          <div className="stats-card">
            <h3>99.9%</h3>
            <p>Ranking Precision Score</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="final-cta">
        <h2>Ready to dominate the search results?</h2>

        <p>
          Join elite SaaS companies leveraging the Sparx SEO framework.
          Start with a comprehensive strategy assessment today.
        </p>

        <div className="cta-buttons">
          <button
            className="btn-accent"
            onClick={() => setShowForm(true)}
          >
            Book a Strategy Call
          </button>

          <button
            className="btn-secondary"
            onClick={() => setShowForm(true)}
          >
            Contact Support
          </button>
        </div>

        <small>
          ⓘ No credit card required for initial strategy assessment.
        </small>
      </section>

      {/* ContactForm Popup */}
      {showForm && (
        <div className="popup-overlay">
          <div className="popup-container">
            <button
              className="close-popup"
              onClick={() => setShowForm(false)}
            >
              ×
            </button>

            <ContactForm />
          </div>
        </div>
      )}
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

export default SEO;