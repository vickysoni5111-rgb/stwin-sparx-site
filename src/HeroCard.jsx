
import React, { useState } from "react";

const products = [

  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3.333 1.667 8.667 1.667 12 0v-5"/>
      </svg>
    ),
    iconBg: "#fff0f0",
    title: "School Management ERP",
    description: "Complete academic administration from admissions to examinations and fee management.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="4"/>
        <line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/>
        <line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/>
        <line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/>
        <line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>
      </svg>
    ),
    iconBg: "#fff0f0",

    title: "Hospital Management (HMS)",
    description: "Streamline patient care, pharmacy inventory, and clinical workflows with integrated EMR.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    iconBg: "#f0f4ff",
    title: "HR Management (HRMS)",
    description: "Automate payroll, attendance, and performance tracking for a modern workforce.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
    iconBg: "#fff0f0",
    title: "POS Billing Software",
    description: "Fast, reliable retail checkout systems with real-time inventory and multi-store sync.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    ),
    iconBg: "#f0f4ff",
    title: "E-Commerce Platform",
    description: "High-conversion online stores with integrated payments and global shipping logistics.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>
      </svg>
    ),
    iconBg: "#fff0f0",
    title: "Travel Booking Platform",
    description: "Comprehensive booking engines for flights, hotels, and tours with dynamic pricing.",
  },
];

const HeroCard = () => {
     const [activeCard, setActiveCard] = useState(null);
  return (
    <section style={styles.section}>
      <p style={styles.eyebrow}>OUR SOFTWARE PRODUCTS</p>
      <h2 style={styles.heading}>Industry-Specific Solutions</h2>
      <p style={styles.subheading}>
        Scalable, secure, and ready-to-deploy software ecosystems tailored for your industry's
        unique challenges.
      </p>

<div style={styles.grid}>
  {products.map((product, index) => (
    <div
      key={index}
      onClick={() => setActiveCard(index)}
      style={{
        ...styles.card,

        ...(activeCard === index
          ? {
              boxShadow: "0 0 35px rgba(37,99,235,0.35)",
              border: "1px solid rgba(37,99,235,0.25)",
              transform: "translateY(-4px)",
            }
          : {}),
      }}
    >
      <div
        style={{
          ...styles.iconWrapper,
          background: product.iconBg,
        }}
      >
        {product.icon}
      </div>

      <h3 style={styles.cardTitle}>
        {product.title}
      </h3>

      <p style={styles.cardDesc}>
        {product.description}
      </p>
    </div>
  ))}
</div>
    </section>
  );
};

const styles = {
  
  section: {
    backgroundColor: "#f0f4ff",
    padding: "64px 24px",
    textAlign: "center",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  eyebrow: {
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "1.5px",
    color: "#e53e3e",
    textTransform: "uppercase",
    marginBottom: "10px",
  },
  heading: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 12px 0",
  },
  subheading: {
    fontSize: "15px",
    color: "#718096",
    maxWidth: "480px",
    margin: "0 auto 48px auto",
    lineHeight: "1.6",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
    maxWidth: "960px",
    margin: "0 auto",
  },
  card: {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  padding: "32px 24px",
  textAlign: "left",
  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  transition: "all 0.3s ease",
  cursor: "pointer",
},
  iconWrapper: {
    width: "56px",
    height: "56px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "20px",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1a202c",
    marginBottom: "10px",
    margin: "0 0 10px 0",
  },
  cardDesc: {
    fontSize: "14px",
    color: "#718096",
    lineHeight: "1.65",
    margin: 0,
  },
};

export default HeroCard;