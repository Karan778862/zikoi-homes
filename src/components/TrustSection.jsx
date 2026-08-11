import React from 'react';

export default function TrustSection() {
  return (
    <section className="trust-section section-padding">
      <div className="container">
        {/* Global Reach Counter (Trust Section) */}
        <div className="global-stats-panel glass-panel">
          <div className="stat-item">
            <span className="stat-number">20+</span>
            <span className="stat-label">Years of Excellence</span>
          </div>
          <div className="stat-item border-left">
            <span className="stat-number">1000+</span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-item border-left">
            <span className="stat-number">100%</span>
            <span className="stat-label">Customized Designs</span>
          </div>
          <div className="stat-item border-left">
            <span className="stat-number">A to Z</span>
            <span className="stat-label">End-to-End Solutions</span>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .trust-section {
          background-color: var(--bg-primary);
        }
        
        /* Stats Panel */
        .global-stats-panel {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          padding: 3rem 2rem;
          border-radius: 8px;
          text-align: center;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .stat-number {
          font-family: var(--font-serif);
          font-size: 3rem;
          font-weight: 700;
          color: var(--color-gold);
          line-height: 1;
        }

        .stat-label {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
        }

        .border-left {
          border-left: 1px solid var(--border-glass);
        }

        @media (max-width: 992px) {
          .global-stats-panel {
            grid-template-columns: repeat(2, 1fr);
            gap: 2.5rem;
          }
          .border-left {
            border-left: none;
          }
        }
        @media (max-width: 576px) {
          .global-stats-panel {
            grid-template-columns: 1fr;
          }
        }
      `}} />
    </section>
  );
}
