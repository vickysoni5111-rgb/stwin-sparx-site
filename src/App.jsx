
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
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
import  Cloud from "./Cloud";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />
        
 
        <Route path="/products" element={<Products />} />
                <Route path="/Portfolio" element={<Portfolio/>} />
          <Route path="/services" element={<Services1/>} />
           <Route path="/contact" element={<Contact/>} />
              <Route path="/Career" element={<Career/>} />
                  <Route path="/about" element={<About/>} />
                  <Route path="/web-home" element={<WebHome />} /> {/* Is path par redirect hoga */}
                  <Route path="/software-home" element={<SoftwareHome />} />
                         <Route path="/Mobile-page" element={<Mobile/>} />
                            <Route path="/AIAgent-page" element={<AIAgent/>} />
                               <Route path="/SEO" element={<SEO/>} />
                                   <Route path="/cloud" element={<Cloud/>} />
                        <Route path="/UI/UX Design" element={<UIUX/>} />


                                 
      </Routes>
    </Router>
    
  );
}

export default App;