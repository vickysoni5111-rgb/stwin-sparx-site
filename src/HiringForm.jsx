import React, { useState } from "react";
import "./HiringForm.css";

const HiringForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    dob: "",
    contactNumber: "",
    email: "",
    education: "",
    yearOfPassing: "",
    bio: "",
    whyChooseUs: "",
    skills: [],
    termsAccepted: false,
  });

  const [currentSkill, setCurrentSkill] = useState("");
  const [resume, setResume] = useState(null);

  // Input elements value state handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Add dynamic dynamic skill tag handler
  const handleAddSkill = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      e.preventDefault();
      if (currentSkill.trim() && formData.skills.length < 5) {
        if (!formData.skills.includes(currentSkill.trim())) {
          setFormData({
            ...formData,
            skills: [...formData.skills, currentSkill.trim()],
          });
        }
        setCurrentSkill("");
      }
    }
  };

  // Remove selected skill tag
  const removeSkill = (indexToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, index) => index !== indexToRemove),
    });
  };

  // File native select frame handler
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResume(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.termsAccepted) {
      alert("Please accept the Terms and Conditions.");
      return;
    }
    console.log("Application Submitted:", formData, "Resume:", resume);
    alert("Application Submitted Successfully!");
  };

  return (
    <div className="hiring-container">
      <div className="form-header">
        <h2>Join the <span>STWIN SPARX</span> Team</h2>
        <p>Build the Future with Us. Fill out your details below to apply.</p>
      </div>

      <form className="hiring-form" onSubmit={handleSubmit}>
        
        {/* ================= SECTION 1: PERSONAL DETAILS (UPER) ================= */}
        <h3 className="section-title">Personal Information</h3>
        <div className="form-grid column-2">
          <div className="input-group">
            <label>First Name*</label>
            <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} placeholder="John" />
          </div>
          <div className="input-group">
            <label>Last Name*</label>
            <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} placeholder="Doe" />
          </div>
        </div>

        <div className="form-grid column-2">
          <div className="input-group">
            <label>Age*</label>
            <input type="number" name="age" required min="18" max="65" value={formData.age} onChange={handleChange} placeholder="24" />
          </div>
          <div className="input-group">
            <label>Date of Birth*</label>
            <input type="date" name="dob" required value={formData.dob} onChange={handleChange} />
          </div>
        </div>

        <div className="form-grid column-2">
          <div className="input-group">
            <label>Contact Number*</label>
            <input type="tel" name="contactNumber" required value={formData.contactNumber} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
          </div>
          <div className="input-group">
            <label>Email Address*</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="johndoe@example.com" />
          </div>
        </div>

        {/* ================= SECTION 2: ACADEMICS ================= */}
        <h3 className="section-title">Academic Background</h3>
        <div className="form-grid column-2">
          <div className="input-group">
            <label>Highest Education*</label>
            <input type="text" name="education" required value={formData.education} onChange={handleChange} placeholder="e.g., B.Tech / MCA" />
          </div>
          <div className="input-group">
            <label>Year of Passing*</label>
            <input type="number" name="yearOfPassing" required min="1990" max="2030" value={formData.yearOfPassing} onChange={handleChange} placeholder="2025" />
          </div>
        </div>

        {/* ================= SECTION 3: SKILLS RELATED TO POSITION (NICHE) ================= */}
        <h3 className="section-title">Position Related Skills</h3>
        <div className="input-group">
          <label>Top 5 Skills* <span className="label-helper">(Press Enter or click Add to save tag)</span></label>
          <div className="skills-input-wrapper">
            <input 
              type="text" 
              value={currentSkill} 
              onChange={(e) => setCurrentSkill(e.target.value)} 
              onKeyDown={handleAddSkill} 
              placeholder={formData.skills.length >= 5 ? "Max 5 skills reached" : "e.g., React, Python, SolidWorks"}
              disabled={formData.skills.length >= 5}
            />
            <button type="button" className="add-skill-btn" onClick={handleAddSkill} disabled={formData.skills.length >= 5}>Add</button>
          </div>
          <div className="skills-tags-container">
            {formData.skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill} <button type="button" onClick={() => removeSkill(index)}>&times;</button>
              </span>
            ))}
          </div>
        </div>

        {/* ================= SECTION 4: BIO & STATEMENT ================= */}
        <h3 className="section-title">Professional Statement</h3>
        <div className="input-group">
          <label>Brief Bio*</label>
          <textarea name="bio" required rows="4" value={formData.bio} onChange={handleChange} placeholder="Tell us a bit about your professional background..."></textarea>
        </div>

        <div className="input-group">
          <label>Why do you want to choose here?*</label>
          <textarea name="whyChooseUs" required rows="4" value={formData.whyChooseUs} onChange={handleChange} placeholder="What motivates you to join STWIN SPARX?"></textarea>
        </div>

        {/* ================= SECTION 5: DOCUMENT/RESUME FILE UPLOADER ================= */}
        <h3 className="section-title">Documents Upload</h3>
        <div className="input-group">
          <label>Attach Resume/CV* <span className="label-helper">(PDF or Document files only)</span></label>
          <div className="file-uploader">
            <input 
              type="file" 
              id="resume-upload" 
              accept=".pdf,.doc,.docx" 
              required 
              onChange={handleFileChange} 
              style={{ display: "none" }}
            />
            <label htmlFor="resume-upload" className="upload-box-trigger">
              <span className="material-symbols-outlined">cloud_upload</span>
              <p>{resume ? `Selected: ${resume.name}` : "Click to select PDF or Document from system"}</p>
            </label>
          </div>
        </div>

        {/* ================= SECTION 6: TERMS & SUBMIT ================= */}
        <div className="checkbox-group">
          <label className="checkbox-container">
            <input type="checkbox" name="termsAccepted" checked={formData.termsAccepted} onChange={handleChange} required />
            <span className="checkmark"></span>
            I agree to the terms & conditions and confirm that all filled information is accurate.
          </label>
        </div>

        <button type="submit" className="submit-form-btn">
          Submit Application
        </button>

      </form>
    </div>
  );
};

export default HiringForm;