import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Blog.css";
import Footer from "./Footer";
import Explore from "./Explore";
// Shared Structural Components
import ContactPopup from "./ContactForm";

// Functional Mock Asset Mapping
import cyberImg from "./assets/Cybersecurity.png";
import cloudImg from "./assets/cloudsolution.png";
import softEngImg from "./assets/softwearengineering.png";
import softEngImg1 from "./assets/webhome.png";

// Animated Secure Image Import
import secureImg from "./assets/secure.png";

const Blog = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Posts");

  const categories = [
    "All Posts",
    "Software Development",
    "AI & Automation",
    "Cybersecurity",
    "Cloud Solutions",
    "Digital Strategy"
  ];

  const featuredInsight = {
    title: "The Future of AI-Driven Enterprise Software Architecture",
    desc: "Explore how generative AI and autonomous agents are reshaping the way we build scalable, resilient enterprise applications in 2026 and beyond.",
    readTime: "12 MIN READ",
    tag: "FEATURED INSIGHT"
  };

  const blogPosts = [
    {
      title: "Zero Trust Architecture for Remote Teams",
      desc: "Implement robust security frameworks that protect your distributed workforce without compromising productivity.",
      img: cyberImg,
      category: "CYBERSECURITY",
      date: "May 12, 2026"
    },
    {
      title: "Optimizing Multi-Cloud Strategies",
      desc: "Learn the intricacies of managing complex cloud environments across AWS, Azure, and Google Cloud.",
      img: cloudImg,
      category: "CLOUD SOLUTIONS",
      date: "May 08, 2026"
    },
    {
      title: "Data-First: Building a Winning Digital Culture",
      desc: "How leadership can leverage professional data visualization to drive cross-departmental alignment.",
      img: softEngImg,
      category: "DIGITAL STRATEGY",
      date: "Apr 29, 2026"
    },
    {
      title: "Scaling Legacy Systems with Modern APIs",
      desc: "Breathe new life into aging infrastructure by implementing scalable, secure API layers for modern integrations.",
      img: softEngImg1,
      category: "SOFTWARE ENGINEERING",
      date: "Apr 22, 2026"
    }
  ];

  // Smooth scroll handler function
  const scrollToArticles = () => {
    const articleSection = document.getElementById("blog-main-section");
    if (articleSection) {
      articleSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="blog-container">
      
      {/* ================= HERO FEATURED INSIGHT SECTION ================= */}
      <section className="blog-hero">
        <div className="hero-content-panel">
          <span className="featured-badge"><span className="star-icon">★</span> {featuredInsight.tag}</span>
          <h1>{featuredInsight.title}</h1>
          <p>{featuredInsight.desc}</p>
          <div className="hero-action-row">
            {/* Click Event attached here */}
            <button className="read-article-btn" onClick={scrollToArticles}>
              Read Article
            </button>
         
          </div>
        </div>
        <div className="hero-graphic-panel">
          <img src={secureImg} alt="Secure AI Dashboard" className="hero-animated-secure-img" />
          <div className="mesh-glow glow-1"></div>
          <div className="mesh-glow glow-2"></div>
        </div>
      </section>

      {/* ================= CATEGORIES FILTER BAR ================= */}
      <nav className="categories-navbar">
        {categories.map((cat) => (
          <button 
            key={cat} 
            className={`category-nav-item ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* ================= MAIN CONTENT GRID (Target ID added here) ================= */}
      <div className="blog-main-layout" id="blog-main-section">
        
        {/* Left Column: Core Blog Feed */}
        <main className="blog-feed">
          {blogPosts.map((post, idx) => (
            <article className="blog-card" key={idx}>
              <div className="card-media-wrapper">
                <img src={post.img} alt={post.title} loading="lazy" />
              </div>
              <div className="card-body">
                <span className="card-category-tag">{post.category}</span>
                <h2>{post.title}</h2>
                <p>{post.desc}</p>
                <div className="card-footer">
                  <span className="post-date">{post.date}</span>
                  <button className="read-more-link">Read More &rarr;</button>
                </div>
              </div>
            </article>
          ))}
        </main>

      </div>

      {/* ================= CUSTOM SOFTWARE CTA SECTION ================= */}
      <section className="software-cta-section">
        <div className="software-cta-box">
          <h2>Need Custom Software Solutions?</h2>
          <p>
            Our team of expert architects and developers is ready to turn your complex 
            challenges into seamless digital experiences.
          </p>
          <div className="software-cta-actions">
            <button className="start-proj-btn" onClick={() => setShowPopup(true)}>
              Start Your Project
            </button>
            <button className="view-port-btn" onClick={() => navigate("/portfolio")}>
              View Our Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Overlay Trigger */}
      <ContactPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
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

        <Footer/>

    </div>
  );
};

export default Blog;