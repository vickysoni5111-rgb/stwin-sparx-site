import React, { useState } from "react";
import "./AIAgent.css";
import Footer from "./Footer";
import ContactPopup from "./ContactForm";

// Asset Import matching your specified path
import aiAgentImage from "./assets/AI Agents image.png";

// Modern Icons for Premium Look
import { FaBolt, FaBrain, FaNetworkWired, FaHeadset, FaChartLine, FaCheckCircle } from "react-icons/fa";
import { MdOutlinePsychology, MdAccountTree, MdHub } from "react-icons/md";
import { GiProgression } from "react-icons/gi";

const AIAgent = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="agent-page-wrapper">
      
      {/* SECTION 1: HERO CONTAINER */}
      <section className="agent-hero-block">
        <div className="agent-hero-left">
          <span className="agent-badge-pill">
            <FaBolt className="badge-bolt" /> Enterprise AI Intelligence
          </span>
          <h1 className="agent-main-title">
            Next-Gen AI Agent Development
          </h1>
          <p className="agent-hero-desc">
            Empowering enterprise growth with autonomous, intelligent agents designed to orchestrate complex workflows, learn from data, and scale your operations with unmatched precision.
          </p>
          <div className="agent-hero-btn-group">
            <button className="btn-crimson-filled" onClick={() => setShowPopup(true)}>
              Start Your Agent Journey
            </button>
            <button className="btn-navy-outline">
              Watch Demo
            </button>
          </div>
        </div>

        <div className="agent-hero-right">
          <div className="agent-hero-img-box">
            <img 
              src={aiAgentImage} 
              alt="Enterprise AI Agent Platform" 
              className="agent-core-hero-asset"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: CORE INTEL CAPABILITIES */}
      <section className="agent-capabilities-section">
        <div className="agent-center-header">
          <h2>Core Intelligence Capabilities</h2>
          <p>Our agents aren't just bots; they are cognitive powerhouses built on sovereign enterprise architecture.</p>
        </div>

        <div className="agent-capabilities-grid">
          <div className="agent-capability-card">
            <div className="agent-icon-wrapper tint-purple">
              <MdOutlinePsychology />
            </div>
            <h3>Custom LLM Training</h3>
            <p>Sovereign model fine-tuning with your proprietary data for industry-specific expertise.</p>
          </div>

          <div className="agent-capability-card">
            <div className="agent-icon-wrapper tint-crimson">
              <MdAccountTree />
            </div>
            <h3>Autonomous Workflows</h3>
            <p>Self-correcting agents that navigate complex multi-step business processes without manual intervention.</p>
          </div>

          <div className="agent-capability-card">
            <div className="agent-icon-wrapper tint-blue">
              <MdHub />
            </div>
            <h3>Seamless Integration</h3>
            <p>Native connectivity with ERP, CRM, and legacy systems via robust API orchestration.</p>
          </div>

          <div className="agent-capability-card">
            <div className="agent-icon-wrapper tint-navy">
              <FaHeadset />
            </div>
            <h3>24/7 Intelligent Support</h3>
            <p>Context-aware support agents that resolve issues with human-like empathy and technical precision.</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE SPARX FRAMEWORK TIMELINE */}
      <section className="agent-framework-section">
        <div className="agent-center-header">
          <h2>The Sparx Engineering Framework</h2>
          <p>A systematic methodology built for rigorous enterprise deployment.</p>
        </div>

        <div className="agent-timeline-container">
          <div className="agent-timeline-line"></div>
          
          <div className="agent-timeline-node">
            <div className="agent-node-number">01</div>
            <h3>Discovery</h3>
            <p>Analyzing pain points and identifying high-impact AI opportunities.</p>
          </div>

          <div className="agent-timeline-node">
            <div className="agent-node-number">02</div>
            <h3>Model Selection</h3>
            <p>Choosing the optimal LLM architecture (Open Source vs Proprietary).</p>
          </div>

          <div className="agent-timeline-node">
            <div className="agent-node-number">03</div>
            <h3>Training & Testing</h3>
            <p>Rigorous fine-tuning and safety alignment on enterprise data.</p>
          </div>

          <div className="agent-timeline-node">
            <div className="agent-node-number">04</div>
            <h3>Deployment</h3>
            <p>Phased rollout into production environments with monitoring.</p>
          </div>

          <div className="agent-timeline-node node-crimson-highlight">
            <div className="agent-node-number high-bg">05</div>
            <h3>Learning (RLHF)</h3>
            <p>Continuous optimization through human feedback loops.</p>
          </div>
        </div>
      </section>

      {/* SECTION 4: EMPOWERING EVERY FUNCTION */}
      <section className="agent-functions-section">
        <div className="agent-center-header">
          <h2>Empowering Every Function</h2>
          <p>Our agents deliver measurable ROI across the entire enterprise value chain, from front-office engagement to back-office efficiency.</p>
        </div>

        <div className="agent-functions-triple-grid">
          {/* Box 1 */}
          <div className="agent-function-box">
            <div className="function-top-meta">
              <span className="fn-tag font-purple">Front Office</span>
              <h3>Customer Support Automation</h3>
            </div>
            <p className="fn-desc">Deploying 24/7 empathetic agents that handle 80% of routine inquiries instantly.</p>
            <div className="fn-metrics-footer">
              <div className="metric-stat-item">
                <span className="stat-big crimson-text">60%</span>
                <span className="stat-lbl">Ticket Volume Reduction</span>
              </div>
              <div className="metric-stat-item">
                <span className="stat-big navy-text">$3.2m</span>
                <span className="stat-lbl">Annual Savings</span>
              </div>
            </div>
          </div>

          {/* Box 2 */}
          <div className="agent-function-box">
            <div className="function-top-meta">
              <span className="fn-tag font-crimson">Growth</span>
              <h3>Sales & Lead Qualification</h3>
            </div>
            <p className="fn-desc">Agents that engage and qualify leads in real-time, 24/7 without delays.</p>
            <div className="fn-metrics-footer">
              <div className="metric-stat-item">
                <span className="stat-big black-text">10x</span>
                <span className="stat-lbl">Lead Qualification Speed</span>
              </div>
            </div>
          </div>

          {/* Box 3 */}
          <div className="agent-function-box">
            <div className="function-top-meta">
              <span className="fn-tag font-blue">Intelligence</span>
              <h3>Real-time Data Analysis</h3>
            </div>
            <p className="fn-desc">Instant synthesis of multi-source unstructured data for strategic executive decision making.</p>
            <div className="fn-metrics-footer">
              <div className="metric-stat-item">
                <span className="stat-big navy-text">99.2%</span>
                <span className="stat-lbl">Accuracy Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: TECHNICAL INTEGRATION / VISIBILITY */}
   <div className="visibility-right-stats-card">
  <span className="status-badge">Operational</span>
  <h4>Global Performance Metrics</h4>
  <span className="card-sub-context">Operational Real-time Analytics</span>
  
  <div className="metric-score-row-block">
    <div className="score-block-card">
      <span className="score-title-label">Task Completion Rate</span>
      <span className="score-number-value">98.4%</span>
      <div className="underline-decorated"></div>
    </div>
    <div className="score-block-card">
      <span className="score-title-label">Cost Reduction</span>
      <span className="score-number-value crimson-color">-42%</span>
      <span className="score-trend-subtext"><FaChartLine /> vs Last Quarter</span>
    </div>
  </div>

  {/* Added Performance Bar Chart */}
  <div className="performance-chart-row">
    <div className="chart-bar" style={{height: '60%'}}></div>
    <div className="chart-bar" style={{height: '80%'}}></div>
    <div className="chart-bar highlight-bar" style={{height: '100%'}}></div>
    <div className="chart-bar" style={{height: '70%'}}></div>
    <div className="chart-bar" style={{height: '85%'}}></div>
  </div>
</div>

      {/* SECTION 6: BOTTOM CALL TO ACTION */}
      <section className="agent-cta-footer-banner">
        <h2>Ready to automate the future?</h2>
        <p>Join elite enterprises who are redefining productivity with custom-built AI agents. Let's audit your workflows today.</p>
        <div className="agent-cta-buttons-flex">
          <button className="btn-crimson-filled-large" onClick={() => setShowPopup(true)}>
            Book Your AI Audit
          </button>
          <button className="btn-navy-outline-large">
            Contact Sales
          </button>
        </div>
      </section>

      <ContactPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
      <Footer />
    </div>
  );
};

export default AIAgent;