import React, { useEffect } from 'react';
import { ArrowLeft, MapPin, Calendar, Layers, Hammer, Shield } from 'lucide-react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import bunglow1 from '../assets/projects/BUNGLOW, NEW YORK/BUNGLOW, NEW YORK(11).jpg';
import bunglow2 from '../assets/projects/BUNGLOW, NEW YORK/BUNGLOW, NEW YORK(19).jpg';
import bunglow3 from '../assets/projects/BUNGLOW, NEW YORK/BUNGLOW, NEW YORK(5).jpg';
import bunglow4 from '../assets/projects/BUNGLOW, NEW YORK/BUNGLOW, NEW YORK(6).jpg';
import one8_1 from '../assets/projects/ONE8 COMMUNE, GURUGRAM/ONE8 COMMUNE , GURUGRAM(1).jpg';
import one8_2 from '../assets/projects/ONE8 COMMUNE, GURUGRAM/ONE8 COMMUNE , GURUGRAM(12).jpg';
import one8_3 from '../assets/projects/ONE8 COMMUNE, GURUGRAM/ONE8 COMMUNE , GURUGRAM(2).jpg';
import one8_4 from '../assets/projects/ONE8 COMMUNE, GURUGRAM/ONE8 COMMUNE , GURUGRAM(4).jpg';
import one8_5 from '../assets/projects/ONE8 COMMUNE, GURUGRAM/ONE8 COMMUNE , GURUGRAM(7).jpg';
import one8_6 from '../assets/projects/ONE8 COMMUNE, GURUGRAM/ONE8 COMMUNE , GURUGRAM(9).jpg';

export default function ProjectDetailView() {
  const location = useLocation();
  const navigate = useNavigate();
  const project = location.state?.project;
  // Scroll to top when the detail view is opened
  useEffect(() => {
    if (project) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const allImages = import.meta.glob('/src/assets/projects/**/*.{png,jpg,jpeg,svg,webp,avif,heic,JPG,JPEG,PNG}', { eager: true, query: '?url' });
  
  const getProjectImages = (projectId) => {
    if (projectId === "BUNGLOW, NEW YORK") {
      return [bunglow1, bunglow2, bunglow3, bunglow4];
    }
    if (projectId === "ONE8 COMMUNE, GURUGRAM") {
      return [one8_1, one8_2, one8_3, one8_4, one8_5, one8_6];
    }
    const images = [];
    const normalizedId = projectId.toLowerCase().replace(/[^a-z0-9]/g, '');
    for (const path in allImages) {
      const normalizedPath = path.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (normalizedPath.includes(normalizedId)) {
        images.push(allImages[path].default || allImages[path]);
      }
    }
    return images;
  };

  const projectImages = project?.id ? getProjectImages(project.id) : [];
  // Use the first dynamically loaded image as main banner, otherwise fallback to project.image or static fallback
  const bannerImage = projectImages.length > 0 ? projectImages[0] : (project?.image || "/luxury_living_room.png");
  
  // The rest are gallery images. If none found, show dummy placeholders so the layout is visible
  const galleryImages = projectImages.length > 0 ? projectImages : [
    bannerImage,
    "/luxury_restaurant.png",
    "/luxury_office.png",
    "/kitchen_showcase.png"
  ];

  const details = {
    overview: "Project overview content will go here. Add your content later.",
    fabrication: "Fabrication details will go here. Add your content later.",
    materials: "Various",
    area: "Varies",
    year: "2024",
    client: "TBD",
    timeline: "Ongoing",
    images: galleryImages
  };

  return (
    <div className="project-detail-view-container">
      {/* Top Banner Navigation */}
      <div className="detail-navbar">
        <div className="container navbar-inner">
          <button className="back-btn" onClick={() => navigate(-1)} id="back-to-portfolio-btn">
            <ArrowLeft className="back-arrow" />
            <span>Back to Workbook</span>
          </button>
          <span className="navbar-project-title">{project.title}</span>
        </div>
      </div>

      {/* Hero Header Area */}
      <div 
        className="detail-hero"
        style={{ backgroundImage: `url("${bannerImage}")` }}
      />

      {/* Main Content Area */}
      <div className="detail-main-content">
        <div className="container">
          
          {/* Project Header Info (Moved below image) */}
          <div className="project-header-info">
            <span className="project-detail-tag">{project.tag}</span>
            <h1 className="project-detail-title">{project.title}</h1>
            <div className="project-meta-row">
              <div className="meta-item">
                <MapPin className="meta-icon" />
                <span>{project.location}</span>
              </div>
              <div className="meta-item">
                <Calendar className="meta-icon" />
                <span>Completed in {details.year}</span>
              </div>
            </div>
          </div>

          <div className="content-layout-grid">
            
            {/* Left Column: Descriptions */}
          <div className="description-column">
            <div className="content-card glass-panel">
              <div className="card-header-icon-title">
                <Layers className="header-icon" />
                <h3>Project Overview</h3>
              </div>
              <p className="card-text">{details.overview}</p>
            </div>

            <div className="content-card glass-panel">
              <div className="card-header-icon-title">
                <Hammer className="header-icon" />
                <h3>Custom Fabrication & Engineering</h3>
              </div>
              <p className="card-text">{details.fabrication}</p>
            </div>

            </div>

          {/* Right Column: Specs Table */}
          <div className="specs-column">
            <div className="specs-card glass-panel">
              <h3>Specifications</h3>
              <div className="spec-table-row">
                <span className="spec-label">Client</span>
                <span className="spec-value">{details.client}</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-label">Location</span>
                <span className="spec-value">{project.location}</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-label">Total Floor Space</span>
                <span className="spec-value">{details.area}</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-label">Core Materials Used</span>
                <span className="spec-value">{details.materials}</span>
              </div>
              <div className="spec-table-row">
                <span className="spec-label">Fabrication Duration</span>
                <span className="spec-value">{details.timeline}</span>
              </div>

              {/* Quality Badges */}
              <div className="quality-badges-box">
                <div className="quality-badge-item">
                  <Shield className="badge-icon" />
                  <div>
                    <h5>Elite Quality</h5>
                    <p>100% premium wood & metals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          </div>

          {/* Project Image Gallery Grid - Moved outside to take full width */}
          <div className="gallery-section">
            <h3>Gallery Showcase</h3>
            <div className="gallery-layout-grid">
              {details.images.map((img, i) => (
                <div key={i} className="gallery-img-box glass-panel">
                  <div className="gallery-img-inner" style={{ backgroundImage: `url("${img}")` }} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .project-detail-view-container {
          width: 100%;
          background-color: var(--bg-primary);
          animation: pageFadeIn 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          padding-top: var(--navbar-height);
        }

        @keyframes pageFadeIn {
          from {
            opacity: 0;
            transform: scale(1.02);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Detail Navbar */
        .detail-navbar {
          width: 100%;
          height: 70px;
          background: rgba(5, 18, 14, 0.85);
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
          box-shadow: var(--shadow-gold);
          transform: translateX(-4px);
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

        .project-header-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 4rem;
          align-items: center;
          text-align: center;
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
        }

        .project-meta-row {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .meta-icon {
          width: 18px;
          height: 18px;
          color: var(--color-gold);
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

        /* Left Column Details */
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

        .content-card h3 {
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

        /* Gallery Showcase */
        .gallery-section {
          margin-top: 4rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .gallery-section h3 {
          font-family: var(--font-sans);
          font-size: 1.5rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          text-align: center;
          margin-bottom: 1rem;
        }

        .gallery-layout-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .gallery-img-box {
          height: 600px;
          border-radius: 8px;
          overflow: hidden;
          cursor: zoom-in;
          /* transition for the box border if any */
          transition: var(--transition-smooth);
        }

        .gallery-img-inner {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          transition: transform 0.5s ease-out;
        }

        .gallery-img-box:hover .gallery-img-inner {
          transform: scale(1.08);
        }

        .gallery-img-box:hover {
          border-color: var(--color-gold);
        }

        /* Right Column Specifications */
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
          font-family: var(--font-sans);
          font-size: 1.35rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          margin-bottom: 2rem;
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

        .spec-table-row:last-of-type {
          border-bottom: none;
        }

        .spec-label {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          font-weight: 600;
          flex-shrink: 0;
        }

        .spec-value {
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-primary);
          text-align: right;
          line-height: 1.4;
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
          .gallery-layout-grid {
            grid-template-columns: 1fr;
          }
          .gallery-img-box {
            height: 400px;
          }
        }

        @media (max-width: 576px) {
          .content-card {
            padding: 1.75rem;
          }
          .specs-card {
            padding: 2rem 1.5rem;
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
