
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import Footer from "./Footer";
import Products from "./Products";
import Portfolio from "./Portfolio";
import Services1 from "./Services1";
import Contact from "./Contact";
import Career from "./Career";
import About from "./About";
import WebHome from "./WebHome";
import SoftwareHome from "./SoftwareHome";
import Mobile from "./Mobile";
import AIAgent from "./AIAgent";
import SEO from "./SEO";
import UIUX from "./UIUX";
import Cloud from "./Cloud";
import Blog from "./Blog";
import "./App.css"
// ScrollToTop component: Har navigation par page ko top par le jayega
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* Yeh line scroll top ke liye zaroori hai */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
        <Route path="/Product" element={<Products />} />
        <Route path="/Portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services1 />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Career" element={<Career />} />
        <Route path="/about" element={<About />} />
        <Route path="/web-home" element={<WebHome />} />
        <Route path="/software-home" element={<SoftwareHome />} />
        <Route path="/Mobile-page" element={<Mobile />} />
        <Route path="/AIAgent-page" element={<AIAgent />} />
        <Route path="/SEO" element={<SEO />} />
        <Route path="/cloud" element={<Cloud />} />
        <Route path="/UI/UX Design" element={<UIUX />} />
      </Routes>
     
    </Router>
  );
}

export default App;