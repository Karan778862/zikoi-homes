import React from 'react';
import { Compass, Lightbulb, PenTool, Layers, Hammer, Key } from 'lucide-react';
import Reveal from './Reveal';

export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Consultation",
      description: "Understanding your vision, lifestyle, and unique requirements.",
      icon: Compass
    },
    {
      num: "02",
      title: "Design & Planning",
      description: "Creating the conceptual framework that brings your vision to life.",
      icon: Lightbulb
    },
    {
      num: "03",
      title: "3D Visualization",
      description: "Refining architectural ideas and interior designs to absolute perfection.",
      icon: PenTool
    },
    {
      num: "04",
      title: "Manufacturing",
      description: "Handpicking the finest premium materials, textures, and finishes.",
      icon: Layers
    },
    {
      num: "05",
      title: "Installation",
      description: "Bringing the design to life with unparalleled precision and care.",
      icon: Hammer
    },
    {
      num: "06",
      title: "Handover",
      description: "Delivering a breathtaking space that exceeds all expectations.",
      icon: Key
    }
  ];

  return (
    <section id="process" className="premium-process-section section-padding">
      <div className="container">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="process-header">
            <div className="process-header-content">
              <span className="process-subtitle">OUR PROCESS</span>
              <h2 className="process-title">A Seamless Journey to Your Dream Home</h2>
            </div>
            <div className="process-header-line"></div>
          </div>
        </Reveal>

        {/* Premium Grid Layout */}
        <div className="premium-process-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={index} direction="up" delay={index * 100}>
                <div className="premium-step-card" style={{ animationDelay: `${index * 100}ms` }}>
                
                {/* Background Watermark */}
                <div className="step-watermark">{step.num}</div>
                
                {/* Glowing Top Border on Hover */}
                <div className="step-glow-line"></div>

                <div className="step-content">
                  <div className="step-icon-wrapper">
                    <Icon className="step-icon" />
                  </div>
                  
                  <div className="step-text">
                    <div className="step-num-small">STEP {step.num}</div>
                    <h4 className="step-title">{step.title}</h4>
                    <p className="step-desc">{step.description}</p>
                  </div>
                </div>
                
              </div>
              </Reveal>
            );
          })}
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .premium-process-section {
          background-color: var(--bg-primary); /* Pure black */
          position: relative;
          padding-top: 8rem;
          padding-bottom: 8rem;
          overflow: hidden;
        }

        /* Ambient Glow in Background */
        .premium-process-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 100%;
          background: radial-gradient(circle, rgba(205, 168, 105, 0.03) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .container {
          position: relative;
          z-index: 1;
        }

        .process-header {
          display: flex;
          align-items: center;
          gap: 4rem;
          margin-bottom: 5rem;
        }

        .process-header-content {
          flex-shrink: 0;
        }

        .process-header-line {
          flex-grow: 1;
          height: 1px;
          background: linear-gradient(90deg, rgba(205, 168, 105, 0.3) 0%, transparent 100%);
        }

        .process-subtitle {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-gold);
          letter-spacing: 0.25em;
          text-transform: uppercase;
          display: block;
          margin-bottom: 1rem;
        }

        .process-title {
          font-family: var(--font-serif);
          font-size: 3.5rem;
          color: #ffffff;
          font-weight: 400;
          margin: 0;
          line-height: 1.2;
        }

        /* Grid */
        .premium-process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
        }

        /* Glassmorphic Card */
        .premium-step-card {
          position: relative;
          background: rgba(20, 20, 20, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 16px;
          padding: 3rem 2.5rem;
          overflow: hidden;
          backdrop-filter: blur(10px);
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          animation: fadeUp 0.8s backwards;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .premium-step-card:hover {
          background: rgba(205, 168, 105, 0.05);
          border-color: rgba(205, 168, 105, 0.3);
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.6), 0 0 30px rgba(205, 168, 105, 0.05);
        }

        /* Hover Top Line Glow */
        .step-glow-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: var(--color-gold);
          transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .premium-step-card:hover .step-glow-line {
          width: 100%;
        }

        /* Big Watermark Number */
        .step-watermark {
          position: absolute;
          right: -10px;
          bottom: -30px;
          font-family: var(--font-serif);
          font-size: 10rem;
          font-weight: 800;
          color: rgba(255, 255, 255, 0.02);
          line-height: 1;
          pointer-events: none;
          transition: all 0.5s ease;
          z-index: 0;
        }

        .premium-step-card:hover .step-watermark {
          color: rgba(205, 168, 105, 0.08);
          transform: scale(1.05) translate(-10px, -10px);
        }

        /* Card Content */
        .step-content {
          position: relative;
          z-index: 1;
        }

        .step-icon-wrapper {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: rgba(205, 168, 105, 0.05);
          border: 1px solid rgba(205, 168, 105, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
          transition: all 0.4s ease;
        }

        .step-icon {
          width: 28px;
          height: 28px;
          color: var(--color-gold);
          transition: all 0.4s ease;
        }

        .premium-step-card:hover .step-icon-wrapper {
          background: var(--color-gold);
          transform: scale(1.1);
        }

        .premium-step-card:hover .step-icon {
          color: #000000;
        }

        .step-num-small {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(255,255,255,0.4);
          letter-spacing: 0.15em;
          margin-bottom: 0.5rem;
        }

        .step-title {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          color: #ffffff;
          font-weight: 400;
          margin-bottom: 1rem;
        }

        .step-desc {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          color: #aaaaaa;
          line-height: 1.6;
          margin: 0;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .premium-process-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .process-title {
            font-size: 3rem;
          }
        }

        @media (max-width: 768px) {
          .process-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 2rem;
          }
          .process-header-line {
            width: 100%;
          }
          .premium-process-grid {
            grid-template-columns: 1fr;
          }
          .premium-step-card {
            padding: 2.5rem 2rem;
          }
          .process-title {
            font-size: 2.5rem;
          }
        }
      `}} />
    </section>
  );
}
