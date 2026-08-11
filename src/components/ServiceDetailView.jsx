import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle, Package, Shield, Settings } from 'lucide-react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';

export default function ServiceDetailView() {
  const location = useLocation();
  const navigate = useNavigate();
  const service = location.state?.service;
  // Scroll to top when opened
  useEffect(() => {
    if (service) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [service]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  // Default detailed info if not fully provided in service object
  const details = {
    overview: service.longDesc || `Experience the pinnacle of design and craftsmanship with our ${service.title} services. We transform visions into reality through meticulous planning, premium materials, and unparalleled attention to detail.`,
    features: service.features || [
      "End-to-end bespoke design solutions",
      "Premium material sourcing globally",
      "Dedicated project management team",
      "In-house master craftsmen"
    ],
    products: service.relatedProducts || [
      "/luxury_living_room.png", 
      "/luxury_office.png", 
      "/luxury_restaurant.png",
      "/luxury_living_room.png"
    ]
  };

  return (
    <div className="service-detail-view-container">
      {/* Top Banner Navigation */}
      <div className="detail-navbar">
        <div className="container navbar-inner">
          <button className="back-btn" onClick={() => navigate(-1)} id="back-to-services-btn">
            <ArrowLeft className="back-arrow" />
            <span>Back to Services</span>
          </button>
          <span className="navbar-project-title">Our Expertise</span>
        </div>
      </div>

      {/* Hero Header Area */}
      <div 
        className="detail-hero"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(5, 18, 14, 0.4) 0%, rgba(0, 0, 0, 0.95) 100%), url(${service.image})` }}
      >
        <div className="container detail-hero-content">
          <span className="project-detail-tag">Signature Service</span>
          <h1 className="project-detail-title">{service.title}</h1>
          <p className="service-hero-desc">{service.desc}</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="detail-main-content">
        <div className="container content-layout-grid">
          
          {/* Left Column: Descriptions & Products */}
          <div className="description-column">
            <div className="content-card glass-panel">
              <div className="card-header-icon-title">
                <Settings className="header-icon" />
                <h3>Service Overview</h3>
              </div>
              <p className="card-text">{details.overview}</p>
              
              <div className="features-list">
                {details.features.map((feature, idx) => (
                  <div key={idx} className="feature-item">
                    <CheckCircle className="feature-icon" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Products Showcase */}
            <div className="gallery-section">
              <h3>Featured Products & Setups</h3>
              <p className="gallery-subtitle">A glimpse into the elements that make up our {service.title} portfolio.</p>
              <div className="products-grid">
                {details.products.map((img, i) => (
                  <div key={i} className="product-card glass-panel">
                    <div 
                      className="product-img"
                      style={{ backgroundImage: `url(${img})` }}
                    />
                    <div className="product-info">
                      <h4>Custom Element {i + 1}</h4>
                      <p>View Details</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact / CTA */}
          <div className="specs-column">
            <div className="specs-card glass-panel">
              <h3>Ready to Start?</h3>
              <p className="cta-desc">Let's discuss how our {service.title} service can bring your vision to life.</p>
              
              <div className="contact-info-box">
                <div className="spec-table-row">
                  <span className="spec-label">Timeline</span>
                  <span className="spec-value">Tailored to Project</span>
                </div>
                <div className="spec-table-row">
                  <span className="spec-label">Consultation</span>
                  <span className="spec-value">Complimentary</span>
                </div>
              </div>

              <button onClick={() => { navigate('/'); setTimeout(() => window.location.hash = 'contact', 100); }} className="btn-premium btn-premium-solid service-cta-btn">
                Request a Quote
              </button>

              {/* Quality Badges */}
              <div className="quality-badges-box">
                <div className="quality-badge-item">
                  <Shield className="badge-icon" />
                  <div>
                    <h5>Global Standards</h5>
                    <p>International quality compliance</p>
                  </div>
                </div>
                <div className="quality-badge-item mt-3">
                  <Package className="badge-icon" />
                  <div>
                    <h5>Turnkey Delivery</h5>
                    <p>From concept to installation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .service-detail-view-container {
          width: 100%;
          background-color: var(--bg-primary);
          animation: pageFadeIn 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          padding-top: var(--navbar-height);
        }

        .service-hero-desc {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin-top: 1rem;
        }

        .features-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--text-primary);
        }

        .feature-icon {
          color: var(--color-gold);
          width: 20px;
          height: 20px;
        }

        .gallery-subtitle {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
        }

        .product-card {
          border-radius: 8px;
          overflow: hidden;
          transition: var(--transition-smooth);
        }

        .product-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-gold);
        }

        .product-img {
          height: 200px;
          background-size: cover;
          background-position: center;
        }

        .product-info {
          padding: 1.25rem;
          background: rgba(0, 0, 0, 0.5);
        }

        .product-info h4 {
          font-family: var(--font-sans);
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
          color: var(--text-primary);
        }

        .product-info p {
          font-size: 0.85rem;
          color: var(--color-gold);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin: 0;
        }

        .cta-desc {
          color: var(--text-secondary);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .service-cta-btn {
          width: 100%;
          justify-content: center;
          margin-top: 2rem;
        }

        .mt-3 {
          margin-top: 1.5rem;
        }

        /* Detail Navbar */
        .detail-navbar {
          width: 100%;
          height: 70px;
          background: rgba(0, 0, 0, 0.85);
          border-bottom: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
        }

        .navbar-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: transparent;
          border: 1px solid var(--color-gold);
          padding: 0.5rem 1.25rem;
          border-radius: 4px;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .back-btn:hover {
          background: var(--color-gold);
          color: var(--bg-primary);
        }

        .back-arrow {
          width: 16px;
          height: 16px;
        }

        .navbar-project-title {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          color: var(--color-gold-light);
          font-weight: 600;
        }

        /* Hero Banner */
        .detail-hero {
          height: 50vh;
          min-height: 400px;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: flex-end;
          padding-bottom: 4rem;
        }

        .detail-hero-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .project-detail-tag {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          color: var(--color-gold);
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-weight: 700;
        }

        .project-detail-title {
          font-size: 3.5rem;
          color: var(--text-primary);
          line-height: 1.15;
          text-shadow: 0 4px 15px rgba(0, 0, 0, 0.6);
        }

        /* Main Content Grid */
        .detail-main-content {
          padding: 5rem 0;
          background-color: var(--bg-primary);
        }

        .content-layout-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: start;
        }

        .description-column {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .content-card {
          padding: 2.5rem;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .card-header-icon-title {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--color-gold);
        }

        .header-icon {
          width: 26px;
          height: 26px;
        }

        .content-card h3, .gallery-section h3, .specs-card h3 {
          font-family: var(--font-sans);
          font-size: 1.35rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }

        .card-text {
          font-size: 1.05rem;
          line-height: 1.75;
          color: var(--text-secondary);
        }

        /* Specifications Area */
        .specs-column {
          position: sticky;
          top: 100px;
        }

        .specs-card {
          padding: 3rem 2.5rem;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
        }

        .specs-card h3 {
          margin-bottom: 1.5rem;
          border-bottom: 1px solid rgba(205, 168, 105, 0.2);
          padding-bottom: 0.75rem;
        }

        .spec-table-row {
          display: flex;
          justify-content: space-between;
          padding: 1.2rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          gap: 1.5rem;
        }

        .spec-label {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .spec-value {
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .quality-badges-box {
          margin-top: 2.5rem;
          background: rgba(205, 168, 105, 0.04);
          border: 1px solid rgba(205, 168, 105, 0.1);
          border-radius: 8px;
          padding: 1.25rem;
        }

        .quality-badge-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .badge-icon {
          width: 32px;
          height: 32px;
          color: var(--color-gold);
          flex-shrink: 0;
        }

        .quality-badge-item h5 {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.15rem;
        }

        .quality-badge-item p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin: 0;
        }

        @keyframes pageFadeIn {
          from { opacity: 0; transform: scale(1.02); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 992px) {
          .content-layout-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .specs-column {
            position: relative;
            top: 0;
          }
          .detail-hero {
            height: 50vh;
            min-height: 350px;
          }
          .project-detail-title {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 576px) {
          .content-card, .specs-card {
            padding: 1.5rem;
          }
          .detail-hero {
            padding-bottom: 2rem;
          }
          .project-detail-title {
            font-size: 2rem;
          }
        }
      `}} />
    </div>
  );
}
