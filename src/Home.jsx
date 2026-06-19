// import React, { useState } from "react";
// import "./Home.css";
// import Footer from "./Footer";
// import Card from "./Card";
// import MyCard from "./MyCard";
// import HeroCard from "./HeroCard";
// import Slider from "./Slider";
// import Explore from "./Explore";
// import paymentImage from "./assets/payment1.png";
// import { FaWhatsapp } from "react-icons/fa";
// import ContactForm from "./ContactForm";

// const Home = () => {
//   const [activeCard, setActiveCard] = useState(0);

//   const services = [
//     {
//       icon: "language",
//       title: "Web Development",
//       desc: "Responsive, high-performance websites that represent your brand perfectly."
//     },
//     {
//       icon: "terminal",
//       title: "Software Dev",
//       desc: "Custom enterprise software built to streamline complex operations."
//     },
//     {
//       icon: "smartphone",
//       title: "Mobile Apps",
//       desc: "Intuitive iOS & Android apps that engage and retain your users."
//     },
//     {
//       icon: "psychology",
//       title: "AI Agents",
//       desc: "Smart automation solutions utilizing modern large language models."
//     },
//     {
//       icon: "search_insights",
//       title: "SEO Strategy",
//       desc: "Data-driven digital marketing to scale your organic visibility and leads."
//     },
//     {
//       icon: "cloud",
//       title: "Cloud Services",
//       desc: "Scalable cloud infrastructure management and migration services."
//     },
//     {
//       icon: "draw",
//       title: "UI/UX Design",
//       desc: "User-centric designs that blend aesthetic beauty with functional flow."
//     },
//     {
//       icon: "hub",
//       title: "IT Consulting",
//       desc: "Expert guidance to align your tech stack with your business goals."
//     }
//   ];

//   return (
//     <div className="home-page">

//       {/* HERO */}

//       <section className="hero">

//         <div className="hero-left">

//           <div className="badge">
//             ⭐ Trusted by 500+ Businesses Worldwide
//           </div>

//           <h1>
//             Transform Your Business
//             <br />
//             with <span>Expert IT Solutions</span>
//           </h1>

//           <p>
//             Empowering enterprises with cutting-edge technology,
//             bespoke software development, and strategic digital consulting
//             to drive unprecedented growth in the modern era.
//           </p>

//        <div className="hero-buttons">
//   {/* बटन 1: इसपर क्लिक करने पर सिर्फ पॉपअप खुलेगा */}
//   <button className="btn-primary" onClick={() => setShowPopup(true)}>
//     Start Your Project →
//   </button>

//   {/* बटन 2: इसपर क्लिक करने पर पॉपअप खुलेगा और बटन की क्लास बदल जाएगी (डार्क ब्लू के लिए) */}
//   <button 
//     className={`btn-secondary ${isConsulted ? "btn-dark-blue" : ""}`}
//     onClick={() => {
//       setIsConsulted(true);
//       setShowPopup(true);
//     }}
//   >
//     Book Free Consultation 📅
//   </button>
// </div>

//         </div>

//         <div className="hero-right">
//           <img src={paymentImage} alt="Hero" />
//         </div>

//       </section>
// <MyCard/>

//       <section className="services">

//   <div className="services-wrapper">

//     <span className="section-tag">
//       WHAT WE OFFER
//     </span>

//     <h2>
//       Complete IT Services for Every Need
//     </h2>

//     <p className="section-description">
//       Strategic tech solutions designed to help your business grow,
//       automate manual tasks, and succeed in a competitive digital landscape.
//     </p>

//     <div className="services-grid">

//       {services.map((service, index) => (
//         <div
//           key={index}
//           className={`service-card ${
//             activeCard === index ? "active" : ""
//           }`}
//           onClick={() => setActiveCard(index)}
//         >
//           <div className="icon-box">
//             <span className="material-symbols-outlined">
//               {service.icon}
//             </span>
//           </div>

//           <h3>{service.title}</h3>

//           <p>{service.desc}</p>

//           <a href="/">Learn More</a>
//         </div>
//       ))}

//     </div>

//   </div>

// </section>
      
// <Card/>
// <HeroCard/>
//   <Slider/>
//   <Explore/>
// <a
//   href="https://wa.me/917738384009"
//   target="_blank"
//   rel="noopener noreferrer"
//   className="whatsapp-float"
// >
//   <FaWhatsapp />
// </a>
//       <Footer/>
    

//     </div>
//   );
// };

// export default Home;
import React, { useState } from "react";
import "./Home.css";
import Footer from "./Footer";
import Card from "./Card";
import MyCard from "./MyCard";
import HeroCard from "./HeroCard";
import Slider from "./Slider";
import Explore from "./Explore";
import paymentImage from "./assets/payment1.png";
import { FaWhatsapp } from "react-icons/fa";
// ContactPopup को इम्पोर्ट किया ताकि एरर न आए
import ContactPopup from "./ContactForm"; 

const Home = () => {
  const [activeCard, setActiveCard] = useState(0);

  // === ये दोनों स्टेट्स यहाँ होना ज़रूरी हैं, वरना व्हाइट स्क्रीन दिखेगी ===
  const [showPopup, setShowPopup] = useState(false);
  const [isConsulted, setIsConsulted] = useState(false);

  const services = [
    {
      icon: "language",
      title: "Web Development",
      desc: "Responsive, high-performance websites that represent your brand perfectly."
    },
    {
      icon: "terminal",
      title: "Software Dev",
      desc: "Custom enterprise software built to streamline complex operations."
    },
    {
      icon: "smartphone",
      title: "Mobile Apps",
      desc: "Intuitive iOS & Android apps that engage and retain your users."
    },
    {
      icon: "psychology",
      title: "AI Agents",
      desc: "Smart automation solutions utilizing modern large language models."
    },
    {
      icon: "search_insights",
      title: "SEO Strategy",
      desc: "Data-driven digital marketing to scale your organic visibility and leads."
    },
    {
      icon: "cloud",
      title: "Cloud Services",
      desc: "Scalable cloud infrastructure management and migration services."
    },
    {
      icon: "draw",
      title: "UI/UX Design",
      desc: "User-centric designs that blend aesthetic beauty with functional flow."
    },
    {
      icon: "hub",
      title: "IT Consulting",
      desc: "Expert guidance to align your tech stack with your business goals."
    }
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-left">

          <div className="badge">
            ⭐ Trusted by 500+ Businesses Worldwide
          </div>

          <h1>
            Transform Your Business
            <br />
            with <span>Expert IT Solutions</span>
          </h1>

          <p>
            Empowering enterprises with cutting-edge technology,
            bespoke software development, and strategic digital consulting
            to drive unprecedented growth in the modern era.
          </p>

          {/* बटन ऑपरेशन्स यहाँ पूरी तरह फिक्स हैं */}
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => setShowPopup(true)}>
              Start Your Project →
            </button>

            <button 
              className={`btn-secondary ${isConsulted ? "btn-dark-blue" : ""}`}
              onClick={() => {
                setIsConsulted(true);
                setShowPopup(true);
              }}
            >
              Book Free Consultation 📅
            </button>
          </div>

        </div>

        <div className="hero-right">
          <img src={paymentImage} alt="Hero" />
        </div>

      </section>
      
      <MyCard />

      {/* SERVICES SECTION */}
      <section className="services">

        <div className="services-wrapper">

          <span className="section-tag">
            WHAT WE OFFER
          </span>

          <h2>
            Complete IT Services for Every Need
          </h2>

          <p className="section-description">
            Strategic tech solutions designed to help your business grow,
            automate manual tasks, and succeed in a competitive digital landscape.
          </p>

          <div className="services-grid">

            {services.map((service, index) => (
              <div
                key={index}
                className={`service-card ${
                  activeCard === index ? "active" : ""
                }`}
                onClick={() => setActiveCard(index)}
              >
                <div className="icon-box">
                  <span className="material-symbols-outlined">
                    {service.icon}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.desc}</p>

                <a href="/">Learn More</a>
              </div>
            ))}

          </div>

        </div>

      </section>
      
      <Card />
      <HeroCard />
      <Slider />
      <Explore />
      
      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/917738384009"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
      >
        <FaWhatsapp />
      </a>
      
      <Footer />

      {/* कांटेक्ट पॉपअप फॉर्म कॉम्पोनेन्ट जो बैकग्राउंड में लोड होगा */}
      <ContactPopup
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
      />

    </div>
  );
};

export default Home;