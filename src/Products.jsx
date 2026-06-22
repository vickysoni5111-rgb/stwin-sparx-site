import React, { useState } from "react";
import "./Products.css";
import Footer from "./Footer";
import ContactPopup from "./ContactForm";
import Explore from "./Explore";
import rocketImg from "./assets/rocket-img.png";
import VideoModal from "./VideoModal";
import schoolImg from "./assets/school-erp.png";
import hospitalImg from "./assets/hospital-hms.png";
import hrImg from "./assets/hr-hrms.png";
import posImg from "./assets/pos-billing.png";
import ecommerceImg from "./assets/ecommerce.png";
import travelImg from "./assets/travel-booking.png";

const Product = () => {
  const [showPopup, setShowPopup] = useState(false);
const [isVideoOpen, setIsVideoOpen] = useState(false);
  const products = [
    {
      title: "School Management ERP",
      desc: "Comprehensive digitization for educational institutions from admissions to grading systems.",
      img: schoolImg,
    },
    {
      title: "Hospital Management (HMS)",
      desc: "Smart healthcare management featuring patient records, pharmacy integration and telemedicine.",
      img: hospitalImg,
    },
    {
      title: "HR Management (HRMS)",
      desc: "Automate payroll, recruitment and employee performance management.",
      img: hrImg,
    },
    {
      title: "POS Billing Software",
      desc: "High-speed retail billing with inventory management and multi-store support.",
      img: posImg,
    },
    {
      title: "E-Commerce Platform",
      desc: "Modern online storefronts with payment gateways and mobile-first design.",
      img: ecommerceImg,
    },
    {
      title: "Travel Booking Platform",
      desc: "Complete booking solution for flights, hotels, buses and holiday packages.",
      img: travelImg,
    },
  ];

  const scrollToProducts = () => {
    document
      .querySelector(".ecosystem")
      .scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="product-page">
        {/* ================= HERO ================= */}

        <section className="hero-section">
          <div className="hero-left">
            <span className="hero-badge">Enterprise Solutions</span>

            <h1>
              Industry-Leading
              <br />
              <span>Software Solutions</span>
            </h1>

            <p>
              Empower your organization with ready-to-deploy, high-performance
              enterprise software designed for scale, security and seamless
              efficiency.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={scrollToProducts}
              >
                Explore Catalog
              </button>

            <button
  className="secondary-btn"
  onClick={() => setIsVideoOpen(true)}
>
  Watch Showcase
</button>
            </div>
          </div>

          <div className="hero-right">
            <img src={rocketImg} alt="Rocket" />
          </div>
        </section>

        {/* ================= PRODUCTS ================= */}

        <section className="ecosystem">

          <span className="section-title">
            OUR SOFTWARE ECOSYSTEM
          </span>

          <h2>Our Software Ecosystem</h2>

          <p className="section-description">
            Powerful cloud-based enterprise solutions for every industry.
          </p>

          <div className="products-grid">
            {products.map((item, index) => (
              <div className="product-card" key={index}>
                <div className="product-icon">
                  <img src={item.img} alt={item.title} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

                <button className="card-btn">
                  Request Demo
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="cta-section">
  <div className="cta-box">
    <h2>Ready to Transform Your Business?</h2>

    <p>
      Join hundreds of businesses using our software solutions to grow
      faster and smarter.
    </p>

    <div className="cta-buttons">
      <button
        className="consult-btn"
        onClick={() => setShowPopup(true)}
      >
        Book a Consultation
      </button>

      <button className="download-btn">
        Download Brochure
      </button>
    </div>
  </div>
</section>
        {/* ================= POPUP ================= */}

        <ContactPopup
          isOpen={showPopup}
          onClose={() => setShowPopup(false)}
        />
    <Explore />
        {/* ================= FOOTER ================= */}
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
<VideoModal
  isOpen={isVideoOpen}
  onClose={() => setIsVideoOpen(false)}
/>
        <Footer />
      </div>
    </>
  );
};

export default Product;