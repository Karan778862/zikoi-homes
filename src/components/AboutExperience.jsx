import React from 'react';
import { Sparkles, Hammer, Ruler, HeartHandshake } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutExperience() {
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <section id="about" className="about-section section-padding">
      <div className="container about-container">
        
        {/* Left Column: Premium Overlapping Images & Spinning Badge */}
        <div ref={leftRef} className="about-visuals reveal-left">
          <div className="image-frame main-frame">
            <img src="/luxury_living_room.png" alt="Luxury Living Room Design" className="about-img" />
          </div>
          <div className="image-frame offset-frame">
            <img src="/luxury_office.png" alt="High End Office Design" className="about-img" />
          </div>
          
          {/* Circular Rotating Badge */}
          <div className="circular-badge-box">
            <div className="circular-badge spin-slow">
              <svg viewBox="0 0 100 100" className="badge-svg">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                <text className="badge-text">
                  <textPath href="#circlePath">
                    • ZIKOI HOMES • SINCE 2009 • DESIGN EXCELLENCE
                  </textPath>
                </text>
              </svg>
            </div>
            <div className="badge-core">20+</div>
          </div>
        </div>

        {/* Right Column: Narrative Content */}
        <div ref={rightRef} className="about-narrative reveal-right">
          <span className="narrative-tag">THE ZIKOI DIFFERENCE</span>
          <h2 className="narrative-heading">Built on Four Pillars</h2>
          <p className="narrative-desc">
            Instead of a generic approach, we set ourselves apart through our commitment to quality, detail, and relationships.
          </p>

          <div className="key-points">
            <div className="point-item">
              <Sparkles className="point-icon" />
              <div>
                <h4>Designed Around You</h4>
                <p>Every project begins with understanding your lifestyle, not just your floor plan.</p>
              </div>
            </div>
            <div className="point-item">
              <Hammer className="point-icon" />
              <div>
                <h4>Crafted In-House</h4>
                <p>We manufacture our own furniture, ensuring complete quality control.</p>
              </div>
            </div>
            <div className="point-item">
              <Ruler className="point-icon" />
              <div>
                <h4>Precision in Every Detail</h4>
                <p>From material selection to finishing, excellence is built into every step.</p>
              </div>
            </div>
            <div className="point-item">
              <HeartHandshake className="point-icon" />
              <div>
                <h4>A Relationship Beyond Delivery</h4>
                <p>We stay connected even after installation because great homes deserve lasting care.</p>
              </div>
            </div>
          </div>

          <div className="about-cta">
            <a href="#contact" className="btn-premium btn-premium-solid">Consult Our Designer</a>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .about-section {
          background-color: var(--bg-primary);
          position: relative;
          overflow: hidden;
        }

        .about-container {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 6rem;
          align-items: center;
        }

        /* Image Visuals Layout */
        .about-visuals {
          position: relative;
          height: 600px;
          display: flex;
          align-items: center;
        }

        .image-frame {
          position: absolute;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          transition: var(--transition-smooth);
        }

        .main-frame {
          width: 70%;
          height: 70%;
          left: 0;
          top: 0;
          border: 1px solid var(--border-glass);
          z-index: 2;
        }

        .offset-frame {
          width: 60%;
          height: 60%;
          right: 5%;
          bottom: 10%;
          border: 2px solid var(--color-gold);
          z-index: 1;
        }

        .about-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition-smooth);
        }

        .about-visuals:hover .main-frame {
          transform: translate(-15px, -15px);
          box-shadow: var(--shadow-lg), 0 10px 30px rgba(205, 168, 105, 0.15);
        }

        .about-visuals:hover .offset-frame {
          transform: translate(15px, 15px);
          box-shadow: var(--shadow-lg), 0 10px 30px rgba(205, 168, 105, 0.15);
        }

        .about-visuals:hover .about-img {
          transform: scale(1.05);
        }

        /* Circular Rotating Badge */
        .circular-badge-box {
          position: absolute;
          right: 35%;
          top: 50%;
          transform: translate(50%, -50%);
          width: 130px;
          height: 130px;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .circular-badge {
          width: 100%;
          height: 100%;
          position: absolute;
        }

        .badge-svg {
          width: 100%;
          height: 100%;
        }

        .badge-text {
          font-family: var(--font-sans);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.1em;
          fill: var(--color-gold-light);
          text-transform: uppercase;
        }

        .badge-core {
          width: 66px;
          height: 66px;
          background: var(--color-gold);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--bg-primary);
          box-shadow: var(--shadow-gold), 0 0 0 8px rgba(197, 168, 128, 0.15);
        }

        /* Narrative Side styling */
        .about-narrative {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .narrative-tag {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          color: var(--color-gold);
          letter-spacing: 0.25em;
          text-transform: uppercase;
          font-weight: 600;
        }

        .narrative-heading {
          font-size: 3rem;
          color: var(--text-primary);
        }

        .narrative-subheading {
          font-family: var(--font-sans);
          font-size: 1.25rem;
          font-weight: 400;
          color: var(--color-gold-light);
          line-height: 1.4;
          margin-bottom: 0.5rem;
        }

        .narrative-desc {
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 1rem;
        }

        /* Points styling */
        .key-points {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .point-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .point-icon {
          color: var(--color-gold);
          width: 24px;
          height: 24px;
          flex-shrink: 0;
          margin-top: 0.15rem;
        }

        .point-item h4 {
          font-size: 1.15rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .point-item p {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        @media (max-width: 992px) {
          .about-container {
            grid-template-columns: 1fr;
            gap: 4rem;
          }

          .about-visuals {
            height: 450px;
          }

          .narrative-heading {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 576px) {
          .about-visuals {
            height: 350px;
          }

          .circular-badge-box {
            width: 100px;
            height: 100px;
          }

          .badge-core {
            width: 50px;
            height: 50px;
            font-size: 1.2rem;
          }
        }
      `}} />
    </section>
  );
}
