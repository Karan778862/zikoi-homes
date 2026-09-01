import React from 'react';
import { Armchair } from 'lucide-react';

export default function Footer() {

  return (
    <footer className="footer-wrapper">
      <div className="container footer-content-grid">
        
        {/* About Brand Column */}
        <div className="footer-col brand-col">
          <a href="#home" className="footer-brand" id="footer-logo">
            <Armchair className="brand-icon" />
            <span className="brand-text">ZIKOI <span className="gold-text">HOMES</span></span>
          </a>
          <p className="footer-about-text">
            We manufacture high-quality standard home furniture, customized furniture, interior doors, wall panels, and built-in walk-in wardrobes. Providing luxury whole-house furnishings solutions for over 20 years.
          </p>
          <div className="social-links">
            <a href="https://www.facebook.com/people/Zikoihomescom/100064678793095/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/zikoihomes/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg className="social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-col links-col">
          <h3>Quick Links</h3>
          <ul className="footer-links-list">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#portfolio">Our Portfolio</a></li>
            <li><a href="#contact">Contact Support</a></li>
          </ul>
        </div>

        {/* Temporary Additional Menu Column */}
        <div className="footer-col links-col">
          <h3>Company Info</h3>
          <ul className="footer-links-list">
            <li><a href="#about-brand">Our Brand</a></li>
            <li><a href="#team">Design Team</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#press">Press & Media</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>

      </div>

      {/* Corporate Declarations / Bottom Bar */}
      <div className="footer-bottom">
        <div className="container bottom-container">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} Zikoi Homes. All Rights Reserved. Crafted for premium lifestyles.
          </p>
          <p className="export-text">
            Overseas exports ranging across Asia, Europe, North America, South America, and Africa.
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .footer-wrapper {
          background-color: var(--bg-primary);
          border-top: 1px solid var(--border-glass);
          padding: 6rem 0 0 0;
          color: var(--text-secondary);
        }

        .footer-content-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 1fr;
          gap: 5rem;
          margin-bottom: 5rem;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .footer-col h3 {
          font-family: var(--font-sans);
          font-size: 1.1rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-primary);
          font-weight: 600;
        }

        /* Brand Column */
        .footer-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 1.6rem;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }

        .footer-about-text {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--text-secondary);
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-links a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 4px;
          border: 1px solid var(--border-glass);
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }

        .social-links a:hover {
          color: var(--bg-primary);
          background: var(--color-gold);
          border-color: var(--color-gold);
          box-shadow: var(--shadow-gold);
          transform: translateY(-2px);
        }

        .social-icon {
          width: 18px;
          height: 18px;
        }

        /* Quick Links Column */
        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .footer-links-list a {
          font-size: 0.95rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .footer-links-list a:hover {
          color: var(--color-gold);
          padding-left: 0.25rem;
        }

        /* Bottom Bar */
        .footer-bottom {
          border-top: 1px solid var(--border-glass);
          padding: 2.5rem 0;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .bottom-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .copyright-text {
          color: var(--text-muted);
        }

        .export-text {
          text-align: right;
          max-width: 500px;
          line-height: 1.4;
        }

        @media (max-width: 992px) {
          .footer-content-grid {
            grid-template-columns: 1fr;
            gap: 3.5rem;
          }
          .bottom-container {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .export-text {
            text-align: left;
          }
        }
      `}} />
    </footer>
  );
}
