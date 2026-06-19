import React, { useState } from "react";
import "./Explore.css";
import ContactPopup from "./ContactForm";

const Explore = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <section className="explore-section">

        <div className="explore-card">

          <h2>
            Let's Build Something Amazing Together
          </h2>

          <p>
            Ready to elevate your business? Get a detailed consultation
            and a customized roadmap for your next digital project today.
          </p>

          <div className="explore-buttons">

            <button
              className="consult-btn"
              onClick={() => setShowPopup(true)}
            >
              Get Free Consultation
            </button>

            <button 
              className="portfolio-btn"
              onClick={() => window.location.href = "/portfolio"}
            >
              Explore Portfolio
            </button>

          </div>

        </div>

      </section>

      <ContactPopup
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
      />
    </>
  );
};

export default Explore;