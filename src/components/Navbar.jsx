import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Armchair } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    'Bed',
    'Side Table',
    'Dinning Table',
    'Office Chair/Table',
    'Sofa',
    'Recliner',
    'Customization'
  ];

  return (
    <nav className={`navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link to="/#home" className="nav-brand" id="nav-logo">
          <img src="/logo.png" alt="Zikoi Homes Logo" className="brand-logo-img" />
        </Link>

        {/* Desktop Menu */}
        <div className="nav-menu-desktop">
          <Link to="/#home" className="nav-link-item">Home</Link>
          <Link to="/#about" className="nav-link-item">About Us</Link>

          {/* Services Dropdown */}
          <div
            className="nav-dropdown-container"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className="nav-link-item dropdown-trigger">
              Our Services <ChevronDown className={`chevron-icon ${dropdownOpen ? 'rotate' : ''}`} />
            </button>
            {dropdownOpen && (
              <div className="nav-dropdown-menu glass-panel">
                {services.map((service) => (
                  <Link
                    key={service}
                    to="/#services"
                    className="dropdown-item-link"
                    onClick={() => setDropdownOpen(false)}
                  >
                    {service}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/#portfolio" className="nav-link-item">Our Portfolio</Link>
          <Link to="/#contact" className="btn-premium btn-nav-cta">Contact Us</Link>
        </div>

        {/* Hamburger Mobile Toggle */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          id="menu-toggle-btn"
        >
          {isOpen ? <X className="toggle-icon" /> : <Menu className="toggle-icon" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`nav-menu-mobile glass-panel ${isOpen ? 'open' : ''}`}>
        <Link to="/#home" onClick={() => setIsOpen(false)} className="mobile-nav-link">Home</Link>
        <Link to="/#about" onClick={() => setIsOpen(false)} className="mobile-nav-link">About Us</Link>

        <div className="mobile-dropdown-section">
          <div className="mobile-dropdown-header">Our Services</div>
          <div className="mobile-dropdown-items">
            {services.map((service) => (
              <Link
                key={service}
                to="/#services"
                onClick={() => setIsOpen(false)}
                className="mobile-dropdown-item"
              >
                {service}
              </Link>
            ))}
          </div>
        </div>

        <Link to="/#portfolio" onClick={() => setIsOpen(false)} className="mobile-nav-link">Our Portfolio</Link>
        <Link to="/#contact" onClick={() => setIsOpen(false)} className="btn-premium btn-mobile-cta">Contact Us</Link>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .navbar-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: var(--navbar-height);
          z-index: 1000;
          transition: var(--transition-smooth);
          display: flex;
          align-items: center;
          border-bottom: 1px solid transparent;
        }

        .navbar-wrapper.scrolled {
          background: var(--bg-glass);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          height: 70px;
          border-bottom: 1px solid var(--border-glass);
          box-shadow: var(--shadow-md);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .nav-brand {
          display: flex;
          align-items: center;
        }

        .brand-logo-img {
          height: 45px; /* Adjust based on preference */
          width: auto;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .nav-brand:hover .brand-logo-img {
          transform: scale(1.05);
        }

        .nav-menu-desktop {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-link-item {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          opacity: 0.85;
          position: relative;
          padding: 0.5rem 0;
        }

        .nav-link-item:hover {
          opacity: 1;
          color: var(--color-gold);
        }

        .dropdown-trigger {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          border: none;
          cursor: pointer;
        }

        .chevron-icon {
          width: 16px;
          height: 16px;
          transition: var(--transition-fast);
        }

        .chevron-icon.rotate {
          transform: rotate(185deg);
        }

        .nav-dropdown-container {
          position: relative;
        }

        .nav-dropdown-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          width: 220px;
          padding: 0.75rem 0;
          margin-top: 0.5rem;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-lg);
          animation: fadeInUp 0.3s ease forwards;
        }

        .dropdown-item-link {
          padding: 0.6rem 1.5rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .dropdown-item-link:hover {
          color: var(--color-gold);
          background: rgba(197, 168, 128, 0.08);
          padding-left: 1.75rem;
        }

        .btn-nav-cta {
          padding: 0.5rem 1.25rem;
          font-size: 0.8rem;
          border-radius: 4px;
        }

        .nav-mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        .toggle-icon {
          width: 28px;
          height: 28px;
        }

        .nav-menu-mobile {
          display: none;
        }

        @media (max-width: 992px) {
          .nav-menu-desktop {
            display: none;
          }

          .nav-mobile-toggle {
            display: block;
          }

          .nav-menu-mobile {
            display: flex;
            flex-direction: column;
            position: fixed;
            top: var(--navbar-height);
            left: 0;
            width: 100%;
            height: calc(100vh - var(--navbar-height));
            padding: 2rem;
            gap: 1.5rem;
            transform: translateX(100%);
            transition: var(--transition-smooth);
            z-index: 999;
            overflow-y: auto;
            border-top: 1px solid var(--border-glass);
          }

          .nav-menu-mobile.open {
            transform: translateX(0);
          }

          .mobile-nav-link {
            font-size: 1.25rem;
            font-weight: 500;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            padding-bottom: 0.75rem;
          }

          .mobile-dropdown-header {
            font-size: 1.1rem;
            color: var(--color-gold);
            margin-bottom: 0.75rem;
          }

          .mobile-dropdown-items {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem;
            padding-left: 0.5rem;
            border-left: 2px solid var(--color-gold-dark);
          }

          .mobile-dropdown-item {
            font-size: 0.9rem;
            color: var(--text-secondary);
          }

          .btn-mobile-cta {
            margin-top: auto;
            justify-content: center;
          }
        }
      `}} />
    </nav>
  );
}
