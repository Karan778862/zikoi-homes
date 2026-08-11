import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServiceDetailView from './components/ServiceDetailView';
import ProjectDetailView from './components/ProjectDetailView';

// Scroll to top or element helper
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    if (hash) {
      // Scroll to element if hash exists
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Small timeout ensures the element is rendered (especially after navigation)
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      // Otherwise scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);
  
  return null;
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Zikoi Homes | Premium Furniture Designers & Custom Fabricators";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Discover Zikoi Homes, premium furniture designers & custom fabricators. Specializing in bespoke home furniture, restaurant setups, bars, & modular cabinetry in Delhi NCR & globally.");
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = "Discover Zikoi Homes, premium furniture designers & custom fabricators. Specializing in bespoke home furniture, restaurant setups, bars, & modular cabinetry in Delhi NCR & globally.";
      document.head.appendChild(meta);
    }

    // Scroll animations are now handled component-level via Reveal.jsx and useScrollReveal.js
    
    // Timer for loading screen
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Loader hides after 2 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Global Loader */}
      <div className={`global-loader ${!loading ? 'hidden' : ''}`}>
        <img src="/logo.png" alt="Zikoi Homes Logo" className="loader-logo" />
      </div>

      <BrowserRouter>
        <ScrollToTop />
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/service" element={<ServiceDetailView />} />
            <Route path="/project" element={<ProjectDetailView />} />
          </Routes>
        </main>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
