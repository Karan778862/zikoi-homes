import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CallToActionBanner() {
  return (
    <section className="cta-banner-section">
      <div className="cta-banner-container">
        <div className="cta-banner-image">
          {/* Using a dark interior placeholder to match the aesthetic */}
          <img src="/Every_Space_Tells.jpg" alt="Premium Furniture Setup" />
        </div>
        <div className="cta-banner-content">
          <h2 className="cta-heading">
            Let's Build Something<br />
            <span className="cta-highlight">Beautiful Together</span>
          </h2>
          <p className="cta-text">Whether you're designing a new home or transforming an existing one, our team is here to bring your vision to life.</p>
          <button className="btn-premium btn-premium-solid cta-btn">
            BOOK YOUR FREE CONSULTATION <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .cta-banner-section {
          background-color: var(--bg-primary);
          padding: 0;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .cta-banner-container {
          display: flex;
          max-width: 100%;
          min-height: 380px;
        }

        .cta-banner-image {
          flex: 0 0 35%;
          position: relative;
        }

        .cta-banner-image::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 30%;
          height: 100%;
          background: linear-gradient(to right, transparent, #030303);
          pointer-events: none;
        }

        .cta-banner-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .cta-banner-content {
          flex: 0 0 65%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 4rem 6rem;
          background-color: #030303;
          background-image: radial-gradient(circle at 30% 50%, rgba(30, 30, 30, 0.4) 0%, #030303 60%);
        }

        .cta-heading {
          font-family: var(--font-serif);
          font-size: 3.5rem;
          line-height: 1.15;
          color: #ffffff;
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .cta-highlight {
          color: var(--color-gold);
          font-weight: 500;
        }

        .cta-text {
          font-size: 1.1rem;
          color: #e0e0e0;
          margin-bottom: 2rem;
          font-family: var(--font-sans);
          letter-spacing: 0.02em;
        }

        .cta-btn {
          align-self: flex-start;
          padding: 1rem 2rem;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          border-radius: 2px !important;
          transition: all 0.3s ease;
        }

        .cta-btn:hover {
          background-color: var(--color-gold-light);
          color: var(--bg-primary);
        }

        @media (max-width: 1200px) {
          .cta-banner-image {
            flex: 0 0 40%;
          }
          .cta-banner-content {
            flex: 0 0 60%;
            padding: 3rem 4rem;
          }
          .cta-heading {
            font-size: 3rem;
          }
        }

        @media (max-width: 992px) {
          .cta-banner-container {
            flex-direction: column;
          }
          
          .cta-banner-image {
            flex: 0 0 auto;
            height: 350px;
          }
          
          .cta-banner-image::after {
            width: 100%;
            height: 30%;
            top: auto;
            bottom: 0;
            background: linear-gradient(to bottom, transparent, #030303);
          }

          .cta-banner-content {
            flex: 0 0 auto;
            padding: 4rem 2rem;
            align-items: center;
            text-align: center;
          }
          
          .cta-btn {
            align-self: center;
          }
        }

        @media (max-width: 576px) {
          .cta-heading {
            font-size: 2.25rem;
          }
          .cta-text {
            font-size: 1rem;
          }
        }
      `}} />
    </section>
  );
}
