import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Proficient Furniture Designers In Delhi NCR",
      subtitle: "EXQUISITE CRAFTSMANSHIP",
      description: "We Deal in all of India & Foreign Countries. Bringing bespoke luxury to homes, restaurants, and hospitality spaces worldwide.",
      // To use a video, uncomment the line below and remove the image line:
      // video: "/path-to-your-video.mp4",
      image: "/luxury_living_room.png",
      video: "/herovideo.mp4",
      cta: "Discover More",
      link: "#portfolio"
    },
    {
      title: "One Should Never Be The Oldest Thing",
      subtitle: "20+ YEARS OF EXPERIENCE",
      description: "Delivering unmatched expertise in custom furniture manufacturing, modular cabinetry, and whole-house premium furnishings since 2009.",
      image: "/luxury_office.png",
      video: "/herovideo1.mp4",
      cta: "Our Heritage",
      link: "#about"
    },
    // {
    //   title: "Design Your Home With Modern Interiors",
    //   subtitle: "GLOBAL SERVICE STANDARDS",
    //   description: "Exporting luxury furniture and custom designs to the United States, United Kingdom, Australia, and beyond. Tailored to your taste.",
    //   image: "/luxury_restaurant.png",
    //   cta: "Get Started",
    //   link: "#contact"
    // }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="hero-section">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          style={slide.image ? { backgroundImage: `linear-gradient(to right, rgba(5, 18, 14, 0.85) 40%, rgba(5, 18, 14, 0.3) 100%), url(${slide.image})` } : { backgroundColor: 'var(--bg-primary)' }}
        >
          {slide.video && (
            <>
              <video autoPlay loop muted playsInline className="hero-video-bg">
                <source src={slide.video} type="video/mp4" />
              </video>
              <div className="hero-video-overlay"></div>
            </>
          )}
          <div className="container hero-container">
            <div className="hero-content">
              {/* <span className="hero-subtitle animate-fade">{slide.subtitle}</span> */}
              <h1 className="hero-title animate-text">{slide.title}</h1>
              {/* <p className="hero-description animate-desc">{slide.description}</p> */}
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button className="carousel-control prev" onClick={prevSlide} aria-label="Previous slide">
        <ChevronLeft />
      </button>
      <button className="carousel-control next" onClick={nextSlide} aria-label="Next slide">
        <ChevronRight />
      </button>

      {/* Slide Indicators */}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hero-section {
          position: relative;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          background-color: var(--bg-primary);
        }

        .hero-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1), visibility 1s;
          display: flex;
          align-items: center;
          z-index: 1;
        }

        .hero-video-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
        }

        .hero-video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.2) 40%, transparent 100%);
          z-index: 1;
        }

        .hero-slide.active {
          opacity: 1;
          visibility: visible;
          z-index: 2;
        }

        .hero-container {
          width: 100%;
          position: absolute !important;
          bottom: 6%;
          left: 25%;
          transform: translateX(-50%);
          text-align: center;
          display: flex;
          justify-content: center;
          z-index: 2;
        }

        .hero-content {
          max-width: 600px;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .hero-subtitle {
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--color-gold);
          letter-spacing: 0.25em;
          text-transform: uppercase;
        }

        .hero-title {
          font-size: 1.8rem;
          color: var(--text-primary);
          line-height: 1.15;
          text-shadow: 0 4px 10px rgba(0, 0, 0, 0.8);
        }

        .hero-description {
          font-size: 1.15rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .cta-arrow {
          width: 18px;
          height: 18px;
          transition: var(--transition-fast);
        }

        .btn-premium:hover .cta-arrow {
          transform: translateX(4px);
        }

        /* Slide Transition Animations */
        .hero-slide.active .hero-subtitle {
          animation: fadeInUp 0.8s cubic-bezier(0.25, 0.8, 0.25, 1) 0.2s forwards;
          opacity: 0;
        }

        .hero-slide.active .hero-title {
          animation: fadeInUp 0.8s cubic-bezier(0.25, 0.8, 0.25, 1) 0.4s forwards;
          opacity: 0;
        }

        .hero-slide.active .hero-description {
          animation: fadeInUp 0.8s cubic-bezier(0.25, 0.8, 0.25, 1) 0.6s forwards;
          opacity: 0;
        }

        .hero-slide.active .hero-cta-group {
          animation: fadeInUp 0.8s cubic-bezier(0.25, 0.8, 0.25, 1) 0.8s forwards;
          opacity: 0;
        }

        .carousel-control {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(18, 18, 18, 0.4);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          width: 54px;
          height: 54px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: var(--transition-smooth);
          backdrop-filter: blur(8px);
        }

        .carousel-control:hover {
          background: var(--color-gold);
          color: var(--bg-primary);
          border-color: var(--color-gold);
          box-shadow: var(--shadow-gold);
        }

        .carousel-control.prev {
          left: 2rem;
        }

        .carousel-control.next {
          right: 2rem;
        }

        .carousel-indicators {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 0.75rem;
          z-index: 10;
        }

        .indicator-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          border: none;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .indicator-dot.active {
          background: var(--color-gold);
          width: 28px;
          border-radius: 4px;
        }

        @media (max-width: 992px) {
          .hero-title {
            font-size: 1.6rem;
          }
          .carousel-control {
            width: 44px;
            height: 44px;
          }
          .carousel-control.prev { left: 1rem; }
          .carousel-control.next { right: 1rem; }
        }

        @media (max-width: 576px) {
          .hero-title {
            font-size: 1.3rem;
          }
          .hero-description {
            font-size: 1rem;
          }
          .carousel-control {
            display: none;
          }
        }
      `}} />
    </section>
  );
}
