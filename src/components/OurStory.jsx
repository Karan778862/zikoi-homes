import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function OurStory() {
  const textRef = useScrollReveal();
  const imgRef = useScrollReveal();

  return (
    <section className="our-story-section section-padding">
      <div className="container story-container">
        <div ref={textRef} className="story-content reveal-up">
          <span className="narrative-tag">OUR STORY</span>
          <h2 className="narrative-heading">Every journey begins with a dream</h2>

          <div className="story-paragraphs">
            <p>
              ...and ours began with a desire to create something meaningful through dedication, craftsmanship, and continuous learning.
            </p>
            <p>
              What started as a passion for learning and mastering the craft gradually evolved into something much bigger. With no shortcuts—only hard work, persistence, and an unwavering commitment to quality—we built Zikoi Homes one step at a time.
            </p>
            <p>
              Today, we proudly manufacture luxury furnishings and bespoke pieces for leading designers and clients across the United States, Dubai, and beyond. Yet, our purpose remains unchanged: to create products that are thoughtfully crafted, timeless in design, and exceptional in quality.
            </p>
            <p className="highlight-text">
              Because for us, luxury is not just what we create—it's the journey, the craftsmanship, and the people behind it.
            </p>
            <p>
              From learning the craft to shaping spaces across the world, our story has never been about growth alone—it has been about earning trust, one detail at a time.
            </p>
          </div>
        </div>

        <div ref={imgRef} className="story-visual reveal-right">
          <img src="./public/Ourstory.png" alt="Zikoi Homes Journey" className="story-image" />
          <div className="story-accent"></div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .our-story-section {
          background-color: var(--bg-secondary);
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .story-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
        }

        .story-content {
          display: flex;
          flex-direction: column;
        }
        
        .narrative-tag {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          color: var(--color-gold);
          letter-spacing: 0.25em;
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 1rem;
          display: block;
        }

        .narrative-heading {
          font-size: 3rem;
          color: var(--text-primary);
          font-family: var(--font-serif);
          margin-bottom: 2rem;
          line-height: 1.2;
        }

        .story-paragraphs p {
          margin-bottom: 1.25rem;
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text-secondary);
        }

        .story-paragraphs p.highlight-text {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          color: var(--color-gold);
          font-style: italic;
          padding-left: 1.5rem;
          border-left: 3px solid var(--color-gold);
          margin: 2rem 0;
        }

        .story-visual {
          position: relative;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        
        .story-image {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.8s ease;
        }

        .story-visual:hover .story-image {
          transform: scale(1.05);
        }

        .story-accent {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: 1px solid rgba(205, 168, 105, 0.3);
          pointer-events: none;
          z-index: 2;
        }

        @media (max-width: 992px) {
          .story-container {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          
          .story-visual {
            order: -1;
          }
          
          .narrative-heading {
            font-size: 2.5rem;
          }
        }
      `}} />
    </section>
  );
}
