import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactQuote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'luxury-residential',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: 'luxury-residential',
        message: ''
      });
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container contact-container">
        
        {/* Left Column: Direct Info */}
        <div className="contact-info-panel">
          <span className="narrative-tag">GET IN TOUCH</span>
          <h2 className="contact-heading">Let's Design Your Dream Space</h2>
          <p className="contact-desc">
            Reach out to our design consultants today. Whether you have custom furniture blueprints or need whole-house furnishing ideas, we are ready to guide you.
          </p>

          <div className="contact-cards-list">
            <div className="contact-detail-card glass-panel">
              <div className="contact-detail-icon">
                <Phone />
              </div>
              <div>
                <span>Call Us At</span>
                <a href="tel:+919899501676" id="phone-link">+91 9899501676</a>
              </div>
            </div>

            <div className="contact-detail-card glass-panel">
              <div className="contact-detail-icon">
                <Mail />
              </div>
              <div>
                <span>Email Us At</span>
                <a href="mailto:info@zikoihomes.com" id="email-link">info@zikoihomes.com</a>
              </div>
            </div>

            <div className="contact-detail-card glass-panel">
              <div className="contact-detail-icon">
                <MapPin />
              </div>
              <div>
                <span>Our Factory & Head Office</span>
                <p>A-12, Makki Masjid, Jaitpur Kalindikunj, Madanpur Khadar, New Delhi, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Consultation Quote Form */}
        <div className="contact-form-panel glass-panel">
          {isSuccess ? (
            <div className="form-success-state">
              <CheckCircle2 className="success-icon" />
              <h3>Thank You!</h3>
              <p>Your quotation request has been received. Our senior furniture designer will reach out to you within 24 hours.</p>
              <button className="btn-premium" onClick={() => setIsSuccess(false)}>Send Another Message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="quote-form">
              <h3>Request A Custom Quotation</h3>
              <p>Share a few details about your project, and our design experts will get in touch with a personalized consultation.</p>

              <div className="form-group-row">
                <div className="form-item">
                  <label htmlFor="name-input">Full Name</label>
                  <input 
                    type="text" 
                    id="name-input" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input" 
                    placeholder="Enter your name" 
                    required 
                  />
                </div>
              </div>

              <div className="form-group-row double">
                <div className="form-item">
                  <label htmlFor="email-input">Email Address</label>
                  <input 
                    type="email" 
                    id="email-input" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input" 
                    placeholder="Enter email address" 
                    required 
                  />
                </div>
                <div className="form-item">
                  <label htmlFor="phone-input">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone-input" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input" 
                    placeholder="+91 XXXXX XXXXX" 
                    required 
                  />
                </div>
              </div>

              <div className="form-item">
                <label htmlFor="project-type">What are you looking to design?</label>
                <select 
                  id="project-type" 
                  name="projectType" 
                  value={formData.projectType}
                  onChange={handleChange}
                  className="form-input select-input"
                >
                  <option value="luxury-residential">Luxury Residential</option>
                  <option value="commercial-spaces">Commercial Spaces</option>
                  <option value="custom-furniture">Custom Furniture</option>
                </select>
              </div>

              <div className="form-item">
                <label htmlFor="message-input">Share Space Dimensions / Project Brief</label>
                <textarea 
                  id="message-input" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input" 
                  placeholder="Tell us about the size, furniture count, or design theme you desire..." 
                  required 
                />
              </div>

              <button 
                type="submit" 
                className="btn-premium btn-premium-solid form-submit-btn"
                disabled={isSubmitting}
                id="submit-quote-btn"
              >
                {isSubmitting ? 'Sending Request...' : 'Send Inquiry'} <Send className="btn-send-icon" />
              </button>
            </form>
          )}
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .contact-section {
          background-color: var(--bg-secondary);
        }

        .contact-container {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 6rem;
          align-items: start;
        }

        /* Direct Info Styling */
        .contact-info-panel {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-heading {
          font-size: 3rem;
          color: var(--text-primary);
        }

        .contact-desc {
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 1rem;
        }

        .contact-cards-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-detail-card {
          padding: 1.5rem;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .contact-detail-icon {
          width: 50px;
          height: 50px;
          border-radius: 4px;
          background: rgba(197, 168, 128, 0.1);
          border: 1px solid rgba(197, 168, 128, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-gold);
          flex-shrink: 0;
        }

        .contact-detail-card span {
          display: block;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          margin-bottom: 0.25rem;
        }

        .contact-detail-card a, .contact-detail-card p {
          font-size: 1.1rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .contact-detail-card a:hover {
          color: var(--color-gold);
        }

        /* Form Styling */
        .contact-form-panel {
          padding: 3.5rem 3rem;
          border-radius: 8px;
        }

        .quote-form h3 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }

        .quote-form p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
        }

        .form-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .form-item label {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .form-group-row.double {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .select-input {
          cursor: pointer;
        }

        /* Styling for dropdown options on dark backgrounds */
        .select-input option {
          background-color: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .form-submit-btn {
          width: 100%;
          justify-content: center;
          padding: 1rem;
          margin-top: 1rem;
        }

        .btn-send-icon {
          width: 16px;
          height: 16px;
        }

        /* Success screen */
        .form-success-state {
          text-align: center;
          padding: 3rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .success-icon {
          width: 64px;
          height: 64px;
          color: var(--color-gold);
        }

        .form-success-state h3 {
          font-size: 2.25rem;
        }

        .form-success-state p {
          color: var(--text-secondary);
          max-width: 400px;
          margin-bottom: 1.5rem;
        }

        @media (max-width: 992px) {
          .contact-container {
            grid-template-columns: 1fr;
            gap: 4rem;
          }

          .contact-form-panel {
            padding: 2.5rem 2rem;
          }
        }

        @media (max-width: 576px) {
          .form-group-row.double {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}} />
    </section>
  );
}
