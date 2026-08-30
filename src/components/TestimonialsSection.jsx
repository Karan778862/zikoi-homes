import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import reviewImg1 from '../assets/review-image/1.jpeg';
import reviewImg2 from '../assets/review-image/2.jpeg';
import reviewImg3 from '../assets/review-image/3.jpeg';
import reviewImg4 from '../assets/review-image/4.jpeg';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [selectedImage, setSelectedImage] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }
  };

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 576) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 992) {
        setVisibleCount(2);
      } else if (window.innerWidth <= 1200) {
        setVisibleCount(3);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const testimonials = [
    {
      name: "VIKAS KHANNA",
      role: "MICHELIN STAR CHEF",
      text: "Zikoi Homes truly understands luxury. They brought my vision in New York to life effortlessly.",
      image: reviewImg1
    },
    {
      name: "PRIYANKA MEHTA",
      role: "DESIGNER",
      text: "Their attention to detail and commitment to perfection is remarkable.",
      image: reviewImg2
    },
    {
      name: "ROHIT BAL",
      role: "ARCHITECT",
      text: "A talented team that combines creativity with precision in every project.",
      image: reviewImg3
    },
    {
      name: "VIRAT KOHLI",
      role: "FOUNDER, 18TH COMMUNE",
      text: "Zikoi Homes created a space that reflects the soul of 18th Commune.",
      image: reviewImg4
    },
    {
      name: "GIANLUCA PELLIZZONI",
      role: "ITALIAN DESIGNER",
      text: "A seamless blend of Italian aesthetics and Indian craftsmanship.",
      image: "/luxury_living_room.png"
    }
  ];

  const totalSlides = testimonials.length - visibleCount + 1 > 0 ? testimonials.length - visibleCount + 1 : 1;

  // Ensure currentIndex stays in bounds if totalSlides changes
  useEffect(() => {
    if (currentIndex >= totalSlides) {
      setCurrentIndex(Math.max(0, totalSlides - 1));
    }
  }, [totalSlides, currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Auto slider removed as per request

  const visibleTestimonials = testimonials.slice(
    currentIndex,
    currentIndex + visibleCount
  );

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="container">
        {/* Section Header with Navigation */}
        <div className="testi-header-wrapper">
          <div className="testi-header-content">
            <span className="testi-subtitle">DESIGNERS & COLLABORATORS</span>
            <h2 className="testi-title">Words From Our Collaborators</h2>
          </div>
          <div className="testi-nav-arrows">
            <button className="testi-nav-btn" onClick={prevSlide} aria-label="Previous reviews">
              <ChevronLeft className="testi-arrow-icon" />
            </button>
            <button className="testi-nav-btn" onClick={nextSlide} aria-label="Next reviews">
              <ChevronRight className="testi-arrow-icon" />
            </button>
          </div>
        </div>

        {/* Cards Row */}
        <div
          className="testimonials-cards-row"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {visibleTestimonials.map((item, index) => (
            <div key={`${currentIndex}-${index}`} className="testi-card-collab" onClick={() => setSelectedImage(item.image)} style={{ cursor: 'pointer' }}>
              {/* Image Container */}
              <div
                className="testi-card-image"
                style={{ backgroundImage: `url(${item.image})` }}
              >
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Popup */}
        {selectedImage && typeof document !== 'undefined' && createPortal(
          <div className="testi-lightbox" onClick={() => setSelectedImage(null)}>
            <div className="testi-lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="testi-lightbox-close" onClick={() => setSelectedImage(null)}>
                <X size={24} />
              </button>
              <img src={selectedImage} alt="Review" className="testi-lightbox-img" />
            </div>
          </div>,
          document.body
        )}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .testimonials-section {
          background-color: #050505; /* Deep black theme */
          position: relative;
          overflow: hidden;
          padding-top: 5rem;
          padding-bottom: 5rem;
        }

        .testimonials-section .container {
          position: relative;
          z-index: 1;
        }

        /* Header Layout */
        .testi-header-wrapper {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 3rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 1rem;
        }

        .testi-header-content {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .testi-subtitle {
          color: var(--color-gold);
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .testi-title {
          color: #ffffff;
          font-family: var(--font-serif);
          font-size: 2.5rem;
          font-weight: 400;
          margin: 0;
        }

        /* Navigation Arrows */
        .testi-nav-arrows {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .testi-nav-btn {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .testi-nav-btn:hover {
          border-color: var(--color-gold);
          color: var(--color-gold);
        }

        .testi-arrow-icon {
          width: 18px;
          height: 18px;
          stroke-width: 1.5;
        }

        /* 4 Cards Grid */
        .testimonials-cards-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        /* Card Design */
        .testi-card-collab {
          background: #0f0f0f;
          border: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          height: 400px;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease, border-color 0.3s ease;
          animation: fade-in 0.5s ease-in-out;
        }

        .testi-card-collab:hover {
          border-color: rgba(205, 168, 105, 0.3);
          transform: translateY(-5px);
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Image Half */
        .testi-card-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          // filter: grayscale(100%) contrast(1.1) brightness(0.7);
          transition: filter 0.4s ease, transform 0.4s ease;
          z-index: 1;
        }

        .testi-card-collab:hover .testi-card-image {
          transform: scale(1.05);
        }

        /* Lightbox Styles */
        .testi-lightbox {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999999;
          padding: 2rem;
        }

        .testi-lightbox-content {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .testi-lightbox-img {
          max-width: 100%;
          max-height: 90vh;
          object-fit: contain;
          border-radius: 8px;
        }

        .testi-lightbox-close {
          position: fixed;
          top: 20px;
          right: 30px;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #fff;
          font-size: 2rem;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          line-height: 1;
          z-index: 1000000;
        }

        .testi-lightbox-close:hover {
          color: var(--color-gold);
          border-color: var(--color-gold);
          background: rgba(0, 0, 0, 0.8);
        }

        @media (max-width: 768px) {
          .testi-lightbox-close {
            top: 10px;
            right: 15px;
            width: 40px;
            height: 40px;
            font-size: 1.5rem;
          }
        }

        /* Always Visible Info */
        .testi-card-info {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 1.5rem;
          background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 60%, transparent 100%);
          z-index: 2;
          transition: transform 0.4s ease, opacity 0.4s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }

        /* Content Half */
        .testi-card-body {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: calc(100% - 80px); /* Leave space for bottom info */
          padding: 2rem 1.5rem;
          z-index: 3;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.4s ease;
        }

        .testi-card-collab:hover .testi-card-body {
          opacity: 1;
          transform: translateY(0);
        }

        .testi-card-name {
          color: #ffffff;
          font-family: var(--font-sans);
          font-size: 1.1rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          margin: 0 0 0.25rem 0;
          text-transform: uppercase;
        }

        .testi-card-role {
          color: var(--color-gold);
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 0;
        }

        .testi-card-text {
          color: #ffffff;
          font-family: var(--font-sans);
          font-size: 1rem;
          line-height: 1.6;
          margin: 0;
          text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }

        .testi-quote-mark {
          color: var(--color-gold);
          font-size: 3rem;
          font-family: Georgia, serif;
          line-height: 1;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        /* Responsive adjustments */
        @media (max-width: 1200px) {
          .testimonials-cards-row {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        
        @media (max-width: 992px) {
          .testimonials-cards-row {
            grid-template-columns: repeat(2, 1fr);
          }
          .testi-title {
            font-size: 2rem;
          }
        }

        @media (max-width: 576px) {
          .testimonials-cards-row {
            grid-template-columns: 1fr;
          }
          .testi-header-wrapper {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }
          .testi-nav-arrows {
            align-self: flex-end;
          }
        }
      `}} />
    </section>
  );
}

