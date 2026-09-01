import React, { useState } from 'react';
import { Layers, Utensils, GlassWater, Landmark } from 'lucide-react';
import { createPortal } from 'react-dom';
import ProjectDetailView from './ProjectDetailView';

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const allImages = import.meta.glob('/src/assets/projects/**/*.{png,jpg,jpeg,svg,webp,avif,heic,JPG,JPEG,PNG}', { eager: true, query: '?url' });

  const getProjectImage = (projectId) => {
    const normalizedId = projectId.toLowerCase().replace(/[^a-z0-9]/g, '');
    for (const path in allImages) {
      const normalizedPath = path.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (normalizedPath.includes(normalizedId)) {
        return allImages[path].default || allImages[path];
      }
    }
    return "/luxury_living_room.png"; // fallback
  };

  const categories = [
    { id: 'all', name: 'All Works', icon: Layers },
    { id: 'residential', name: 'Residential', icon: Landmark },
    { id: 'commercial', name: 'Commercial', icon: Utensils }
  ];

  const projects = [
    {
      id: "PUNJAB MEET HOUSE",
      title: "PUNJAB MEET HOUSE",
      location: "Jersey City",
      category: "commercial",
      tag: "Commercial Space",
      image: getProjectImage("PUNJAB MEET HOUSE")
    },
    {
      id: "ONE8 COMMUNE, GURUGRAM",
      title: "ONE8 COMMUNE, GURUGRAM",
      location: "Gurugram",
      category: "commercial",
      tag: "Commercial Space",
      image: getProjectImage("ONE8 COMMUNE, GURUGRAM")
    },
    {
      id: "BUNGLOW, NEW YORK",
      title: "BUNGLOW, NEW YORK",
      location: "New York",
      category: "residential",
      tag: "Luxury Residential",
      image: getProjectImage("BUNGLOW, NEW YORK")
    },
    {
      id: "custom-furniture-zikoi",
      title: "Custom Furniture Zikoi",
      location: "New Delhi",
      category: "commercial",
      tag: "Bespoke Furniture",
      image: getProjectImage("custom-furniture-zikoi")
    },
    {
      id: "residential-project",
      title: "Residential Website",
      location: "New Delhi",
      category: "residential",
      tag: "Luxury Residential",
      image: getProjectImage("residential-project")
    },
    {
      id: "website-zikoi",
      title: "Website Zikoi",
      location: "New York",
      category: "commercial",
      tag: "Commercial Space",
      image: getProjectImage("website-zikoi")
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  return (
    <section id="portfolio" className="portfolio-section section-padding">
      <div className="container">
        


        {/* Filter Navigation */}
        <div className="portfolio-filters-wrapper">
          <div className="portfolio-filters glass-panel">
            {categories.map((cat) => {
              const IconComponent = cat.icon;
              return (
                <button
                  key={cat.id}
                  className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat.id)}
                >
                  <IconComponent className="filter-icon" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <div 
              key={index} 
              className="portfolio-card glass-panel animate-fade-in-up"
              onClick={() => handleProjectClick(project)}
            >
              <div className="project-image-wrapper">
                <div 
                  className="project-image-box" 
                  style={{ backgroundImage: `url("${project.image}")` }}
                />
              </div>
              <div className="project-info">
                <span className="project-tag">{project.tag}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-location">{project.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Global Reach Counter (Trust Section moved to separate component) */}

      </div>

      {selectedProject && typeof document !== 'undefined' && createPortal(
        <ProjectDetailView project={selectedProject} onClose={() => setSelectedProject(null)} />,
        document.body
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .portfolio-section {
          background-color: var(--bg-primary);
          position: relative;
        }

        /* Filter Controls */
        .portfolio-filters-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 4rem;
        }

        .portfolio-filters {
          display: flex;
          padding: 0.5rem;
          border-radius: 30px;
          gap: 0.5rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .filter-btn {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 0.75rem 1.5rem;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          border-radius: 25px;
          transition: var(--transition-smooth);
        }

        .filter-btn:hover {
          color: var(--color-gold);
        }

        .filter-btn.active {
          background: var(--color-gold);
          color: var(--bg-primary);
          box-shadow: var(--shadow-gold);
        }

        .filter-icon {
          width: 16px;
          height: 16px;
        }

        /* Portfolio Grid */
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
          margin-bottom: 5rem;
        }

        .portfolio-card {
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .project-image-wrapper {
          width: 100%;
          height: 280px;
          overflow: hidden;
        }

        .project-image-box {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          transition: var(--transition-smooth);
        }

        .portfolio-card:hover .project-image-box {
          transform: scale(1.05);
        }

        .project-info {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .project-tag {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          color: var(--color-gold);
          text-transform: uppercase;
          letter-spacing: 0.15em;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .project-title {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .project-location {
          font-size: 0.9rem;
          color: var(--text-secondary);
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

        @media (max-width: 768px) {
          .global-stats-panel {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .border-left {
            border-left: none;
            border-top: 1px solid var(--border-glass);
            padding-top: 2rem;
          }
        }
      `}} />
    </section>
  );
}
