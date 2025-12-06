import { useState, useRef } from 'react';
import html2pdf from 'html2pdf.js';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    eduDegree: '',
    eduInstitution: '',
    eduYear: '',
    jobTitle: '',
    company: '',
    jobDuration: '',
    jobDescription: '',
    skills: '',
  });

  const [showPreview, setShowPreview] = useState(false);
  const resumeRef = useRef();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Validate form
  const validateForm = () => {
    if (!formData.fullName.trim()) {
      alert('⚠️ Please enter your full name');
      return false;
    }
    if (!formData.email.trim()) {
      alert('⚠️ Please enter your email');
      return false;
    }
    return true;
  };

  // Generate Preview
  const handlePreview = () => {
    if (validateForm()) {
      setShowPreview(true);
    }
  };

  // Download PDF
  const handleDownloadPDF = () => {
    if (!validateForm()) return;

    const element = resumeRef.current;
    const options = {
      margin: 10,
      filename: `Resume_${formData.fullName.replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };

    html2pdf().set(options).from(element).save();
  };

  // Reset form
  const handleReset = () => {
    if (confirm('🔄 Are you sure you want to clear all data?')) {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        location: '',
        summary: '',
        eduDegree: '',
        eduInstitution: '',
        eduYear: '',
        jobTitle: '',
        company: '',
        jobDuration: '',
        jobDescription: '',
        skills: '',
      });
      setShowPreview(false);
    }
  };

  const skillsArray = formData.skills
    .split(',')
    .map(skill => skill.trim())
    .filter(skill => skill);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>📄 Resume Builder</h1>
        <p>Create your professional resume instantly</p>
      </header>

      <div className="main-wrapper">
        {/* Form Section */}
        <section className="form-section">
          <h2>Fill Your Details</h2>

          {/* Personal Info */}
          <div className="form-group">
            <h3>👤 Personal Information</h3>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="input-field"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="input-field"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="input-field"
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          {/* Professional Summary */}
          <div className="form-group">
            <h3>✍️ Professional Summary</h3>
            <textarea
              name="summary"
              placeholder="Write a brief summary about yourself..."
              value={formData.summary}
              onChange={handleChange}
              className="textarea-field"
            />
          </div>

          {/* Education */}
          <div className="form-group">
            <h3>🎓 Education</h3>
            <input
              type="text"
              name="eduDegree"
              placeholder="Degree (e.g., B.Tech, BCA)"
              value={formData.eduDegree}
              onChange={handleChange}
              className="input-field"
            />
            <input
              type="text"
              name="eduInstitution"
              placeholder="Institution/University"
              value={formData.eduInstitution}
              onChange={handleChange}
              className="input-field"
            />
            <input
              type="text"
              name="eduYear"
              placeholder="Year of Graduation (e.g., 2024)"
              value={formData.eduYear}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          {/* Experience */}
          <div className="form-group">
            <h3>💼 Work Experience</h3>
            <input
              type="text"
              name="jobTitle"
              placeholder="Job Title"
              value={formData.jobTitle}
              onChange={handleChange}
              className="input-field"
            />
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
              className="input-field"
            />
            <input
              type="text"
              name="jobDuration"
              placeholder="Duration (e.g., 2022-2024)"
              value={formData.jobDuration}
              onChange={handleChange}
              className="input-field"
            />
            <textarea
              name="jobDescription"
              placeholder="Describe your responsibilities..."
              value={formData.jobDescription}
              onChange={handleChange}
              className="textarea-field"
            />
          </div>

          {/* Skills */}
          <div className="form-group">
            <h3>⚡ Skills</h3>
            <textarea
              name="skills"
              placeholder="List your skills (comma separated). E.g., JavaScript, React, Python, etc."
              value={formData.skills}
              onChange={handleChange}
              className="textarea-field"
            />
          </div>

          {/* Action Buttons */}
          <div className="button-group">
            <button onClick={handlePreview} className="btn btn-primary">
              👁️ Preview
            </button>
            <button onClick={handleDownloadPDF} className="btn btn-success">
              ⬇️ Download PDF
            </button>
            <button onClick={handleReset} className="btn btn-secondary">
              🔄 Reset
            </button>
          </div>
        </section>

        {/* Preview Section */}
        <section className="preview-section">
          <h2>Resume Preview</h2>
          {!showPreview ? (
            <p style={{ textAlign: 'center', color: '#999', marginTop: '50px' }}>
              Fill in the form and click "Preview" to see your resume here
            </p>
          ) : (
            <div ref={resumeRef} className="resume-preview">
              <div className="resume-header">
                <div className="resume-name">{formData.fullName || 'Your Name'}</div>
                <div className="resume-contact">
                  {formData.email && `📧 ${formData.email}`}
                  {formData.phone && ` | 📱 ${formData.phone}`}
                  {formData.location && ` | 📍 ${formData.location}`}
                </div>
              </div>

              {formData.summary && (
                <div className="resume-section">
                  <div className="resume-section-title">👤 Professional Summary</div>
                  <div className="resume-content">{formData.summary}</div>
                </div>
              )}

              {(formData.eduDegree || formData.eduInstitution) && (
                <div className="resume-section">
                  <div className="resume-section-title">🎓 Education</div>
                  <div className="resume-content">
                    <strong>{formData.eduDegree || 'Degree'}</strong>
                    <br />
                    {formData.eduInstitution && `${formData.eduInstitution}`}
                    {formData.eduYear && ` | ${formData.eduYear}`}
                  </div>
                </div>
              )}

              {(formData.jobTitle || formData.company) && (
                <div className="resume-section">
                  <div className="resume-section-title">💼 Work Experience</div>
                  <div className="resume-content">
                    <strong>{formData.jobTitle || 'Job Title'}</strong> | {formData.company || 'Company'}
                    <br />
                    {formData.jobDuration && <em>{formData.jobDuration}</em>}
                    <br />
                    {formData.jobDescription}
                  </div>
                </div>
              )}

              {skillsArray.length > 0 && (
                <div className="resume-section">
                  <div className="resume-section-title">⚡ Skills</div>
                  <div className="resume-content">
                    {skillsArray.join(' • ')}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
