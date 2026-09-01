import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import Reveal from './Reveal';

export default function HighlightServices() {
  const [selectedService, setSelectedService] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Aap yahan se images, title, aur description aasaani se change kar sakte hain
  const signatureServices = [
    {
      id: 1,
      title: "Luxury Residential",
      desc: "Bespoke living environments tailored to your unique lifestyle.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4EoaJrV7IhlfqTZXEOYcAsD7oags1fVaPpYMWpddJXpIy-WQTaJ9Vxp6S4qPMA_pfop_sgKJoV20gmeHeWJFgfzInVg2SoKzq-glyDt2SUkKV5S6lWIkc0DyD-pA5RA0XI_iegVnJX3xr9W_0yHEwbPhDh1MaDYT0JYsL5eL8NYBFcNeQLb-WRN2n_cNwELKBotUJ7ebHTersQIqTAKm8pSMe-ozK7ynEsY-LlnDhEeJUxFilqxDlXqsqqi5T5ddzwq1-FyLINAE",
      type: "tall", // 3 columns row
      galleryImages: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB4EoaJrV7IhlfqTZXEOYcAsD7oags1fVaPpYMWpddJXpIy-WQTaJ9Vxp6S4qPMA_pfop_sgKJoV20gmeHeWJFgfzInVg2SoKzq-glyDt2SUkKV5S6lWIkc0DyD-pA5RA0XI_iegVnJX3xr9W_0yHEwbPhDh1MaDYT0JYsL5eL8NYBFcNeQLb-WRN2n_cNwELKBotUJ7ebHTersQIqTAKm8pSMe-ozK7ynEsY-LlnDhEeJUxFilqxDlXqsqqi5T5ddzwq1-FyLINAE",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCyLbkAyvBWvK10Ng5eORsFuktr_B74GEbFi5XsWC0VdazGWpEoLdiXLhLFHrh4cGLHRtCu31nkEvZYug98m4slA8Ld3zl8kX2qi1pwK8I6S7CTMdUksjh_w-bFxXWjc2MSuXGrF981qrYRpBWxYW6YwRaWIPto32_FusOr6BfTz6EtShGsxoTdQLLRhtQQy_qb4f-k5zEQLuEtprRIjdH_MfxTisfiK8dYGYr9s9719mBX-NtBNKo8eSCMK3b6HzlTOOX7tnPg1uk",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBt5NUfM0g2z7wStxwmOqEOvRfcpk_H4O0-d11PhcT_tNfCjuiId0EnYjBvFmd-PZbK66UgxbZ1_3CsyWzHamsQmDcy60WAfz0rCArqdChfI5TrqqRGRZ5Sw0sukFhHAtt6qmEaDmyZzJPvwTeIIn5WY6AlBMX1OmAYB2TartTcZZI9bpjBCs99DkO3FTtU365y_clFHHJi-HGqm0jZtQzZs4OlkuQhC9xDnMMUw4FJgZpOtpysSiT8UXT_Cq_NP87t5dG7iEyz9MQ"
      ]
    },
    {
      id: 2,
      title: "Commercial Spaces",
      desc: "Designing environments that elevate your brand's physical presence.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyLbkAyvBWvK10Ng5eORsFuktr_B74GEbFi5XsWC0VdazGWpEoLdiXLhLFHrh4cGLHRtCu31nkEvZYug98m4slA8Ld3zl8kX2qi1pwK8I6S7CTMdUksjh_w-bFxXWjc2MSuXGrF981qrYRpBWxYW6YwRaWIPto32_FusOr6BfTz6EtShGsxoTdQLLRhtQQy_qb4f-k5zEQLuEtprRIjdH_MfxTisfiK8dYGYr9s9719mBX-NtBNKo8eSCMK3b6HzlTOOX7tnPg1uk",
      type: "tall",
      galleryImages: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCyLbkAyvBWvK10Ng5eORsFuktr_B74GEbFi5XsWC0VdazGWpEoLdiXLhLFHrh4cGLHRtCu31nkEvZYug98m4slA8Ld3zl8kX2qi1pwK8I6S7CTMdUksjh_w-bFxXWjc2MSuXGrF981qrYRpBWxYW6YwRaWIPto32_FusOr6BfTz6EtShGsxoTdQLLRhtQQy_qb4f-k5zEQLuEtprRIjdH_MfxTisfiK8dYGYr9s9719mBX-NtBNKo8eSCMK3b6HzlTOOX7tnPg1uk",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB4EoaJrV7IhlfqTZXEOYcAsD7oags1fVaPpYMWpddJXpIy-WQTaJ9Vxp6S4qPMA_pfop_sgKJoV20gmeHeWJFgfzInVg2SoKzq-glyDt2SUkKV5S6lWIkc0DyD-pA5RA0XI_iegVnJX3xr9W_0yHEwbPhDh1MaDYT0JYsL5eL8NYBFcNeQLb-WRN2n_cNwELKBotUJ7ebHTersQIqTAKm8pSMe-ozK7ynEsY-LlnDhEeJUxFilqxDlXqsqqi5T5ddzwq1-FyLINAE",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBt5NUfM0g2z7wStxwmOqEOvRfcpk_H4O0-d11PhcT_tNfCjuiId0EnYjBvFmd-PZbK66UgxbZ1_3CsyWzHamsQmDcy60WAfz0rCArqdChfI5TrqqRGRZ5Sw0sukFhHAtt6qmEaDmyZzJPvwTeIIn5WY6AlBMX1OmAYB2TartTcZZI9bpjBCs99DkO3FTtU365y_clFHHJi-HGqm0jZtQzZs4OlkuQhC9xDnMMUw4FJgZpOtpysSiT8UXT_Cq_NP87t5dG7iEyz9MQ"
      ]
    },
    {
      id: 3,
      title: "Custom Furniture",
      desc: "Unique pieces designed and crafted for your specific spatial needs.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBt5NUfM0g2z7wStxwmOqEOvRfcpk_H4O0-d11PhcT_tNfCjuiId0EnYjBvFmd-PZbK66UgxbZ1_3CsyWzHamsQmDcy60WAfz0rCArqdChfI5TrqqRGRZ5Sw0sukFhHAtt6qmEaDmyZzJPvwTeIIn5WY6AlBMX1OmAYB2TartTcZZI9bpjBCs99DkO3FTtU365y_clFHHJi-HGqm0jZtQzZs4OlkuQhC9xDnMMUw4FJgZpOtpysSiT8UXT_Cq_NP87t5dG7iEyz9MQ",
      type: "tall",
      galleryImages: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBt5NUfM0g2z7wStxwmOqEOvRfcpk_H4O0-d11PhcT_tNfCjuiId0EnYjBvFmd-PZbK66UgxbZ1_3CsyWzHamsQmDcy60WAfz0rCArqdChfI5TrqqRGRZ5Sw0sukFhHAtt6qmEaDmyZzJPvwTeIIn5WY6AlBMX1OmAYB2TartTcZZI9bpjBCs99DkO3FTtU365y_clFHHJi-HGqm0jZtQzZs4OlkuQhC9xDnMMUw4FJgZpOtpysSiT8UXT_Cq_NP87t5dG7iEyz9MQ",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCyLbkAyvBWvK10Ng5eORsFuktr_B74GEbFi5XsWC0VdazGWpEoLdiXLhLFHrh4cGLHRtCu31nkEvZYug98m4slA8Ld3zl8kX2qi1pwK8I6S7CTMdUksjh_w-bFxXWjc2MSuXGrF981qrYRpBWxYW6YwRaWIPto32_FusOr6BfTz6EtShGsxoTdQLLRhtQQy_qb4f-k5zEQLuEtprRIjdH_MfxTisfiK8dYGYr9s9719mBX-NtBNKo8eSCMK3b6HzlTOOX7tnPg1uk",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB4EoaJrV7IhlfqTZXEOYcAsD7oags1fVaPpYMWpddJXpIy-WQTaJ9Vxp6S4qPMA_pfop_sgKJoV20gmeHeWJFgfzInVg2SoKzq-glyDt2SUkKV5S6lWIkc0DyD-pA5RA0XI_iegVnJX3xr9W_0yHEwbPhDh1MaDYT0JYsL5eL8NYBFcNeQLb-WRN2n_cNwELKBotUJ7ebHTersQIqTAKm8pSMe-ozK7ynEsY-LlnDhEeJUxFilqxDlXqsqqi5T5ddzwq1-FyLINAE",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBt5NUfM0g2z7wStxwmOqEOvRfcpk_H4O0-d11PhcT_tNfCjuiId0EnYjBvFmd-PZbK66UgxbZ1_3CsyWzHamsQmDcy60WAfz0rCArqdChfI5TrqqRGRZ5Sw0sukFhHAtt6qmEaDmyZzJPvwTeIIn5WY6AlBMX1OmAYB2TartTcZZI9bpjBCs99DkO3FTtU365y_clFHHJi-HGqm0jZtQzZs4OlkuQhC9xDnMMUw4FJgZpOtpysSiT8UXT_Cq_NP87t5dG7iEyz9MQ",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCyLbkAyvBWvK10Ng5eORsFuktr_B74GEbFi5XsWC0VdazGWpEoLdiXLhLFHrh4cGLHRtCu31nkEvZYug98m4slA8Ld3zl8kX2qi1pwK8I6S7CTMdUksjh_w-bFxXWjc2MSuXGrF981qrYRpBWxYW6YwRaWIPto32_FusOr6BfTz6EtShGsxoTdQLLRhtQQy_qb4f-k5zEQLuEtprRIjdH_MfxTisfiK8dYGYr9s9719mBX-NtBNKo8eSCMK3b6HzlTOOX7tnPg1uk",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB4EoaJrV7IhlfqTZXEOYcAsD7oags1fVaPpYMWpddJXpIy-WQTaJ9Vxp6S4qPMA_pfop_sgKJoV20gmeHeWJFgfzInVg2SoKzq-glyDt2SUkKV5S6lWIkc0DyD-pA5RA0XI_iegVnJX3xr9W_0yHEwbPhDh1MaDYT0JYsL5eL8NYBFcNeQLb-WRN2n_cNwELKBotUJ7ebHTersQIqTAKm8pSMe-ozK7ynEsY-LlnDhEeJUxFilqxDlXqsqqi5T5ddzwq1-FyLINAE"
      ]
    }
  ];

  const tallServices = signatureServices.filter(s => s.type === "tall");
  const wideServices = signatureServices.filter(s => s.type === "wide");

  const handleServiceClick = (item) => {
    setSelectedService(item);
    setActiveImageIndex(0);
  };

  const closeGallery = () => {
    setSelectedService(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (selectedService) {
      setActiveImageIndex((prev) => (prev + 1) % selectedService.galleryImages.length);
    }
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (selectedService) {
      setActiveImageIndex((prev) => (prev - 1 + selectedService.galleryImages.length) % selectedService.galleryImages.length);
    }
  };

  return (
    <section id="services" className="signature-section section-padding">
      <div className="container">

        {/* Section Header */}
        <Reveal direction="up">
          <div className="signature-header-row">
            <div className="signature-header-text">
              <span className="signature-subtitle">Projects</span>
              <h2 className="signature-title">Spaces we have brought to life.</h2>
            </div>
            <div className="signature-line"></div>
          </div>
        </Reveal>

        {/* Top Grid (3 columns) */}
        <div className="signature-grid-tall">
          {tallServices.map((item, index) => (
            <Reveal key={item.id} direction="up" delay={index * 100}>
              <div
                className="signature-card card-tall"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => handleServiceClick(item)}
              >
                <div className="sig-image-container">
                  <img src={item.image} alt={item.title} className="sig-image" />
                </div>
                <div className="sig-gradient-overlay"></div>
                <div className="sig-content">
                  <h3 className="sig-card-title">{item.title}</h3>
                  <p className="sig-card-desc">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Grid (2 columns) */}
        <div className="signature-grid-wide">
          {wideServices.map((item, index) => (
            <Reveal key={item.id} direction="up" delay={index * 100}>
              <div
                className="signature-card card-wide"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => handleServiceClick(item)}
              >
                <div className="sig-image-container">
                  <img src={item.image} alt={item.title} className="sig-image" />
                </div>
                <div className="sig-gradient-overlay"></div>
                <div className="sig-content">
                  <h3 className="sig-card-title">{item.title}</h3>
                  <p className="sig-card-desc">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>

      {/* Gallery Modal using Portal to avoid transform/z-index issues */}
      {selectedService && createPortal(
        <div className="gallery-modal" onClick={closeGallery}>
          <button className="gallery-close" onClick={closeGallery}>X</button>
          <div className="gallery-content" onClick={(e) => e.stopPropagation()}>
            <button className="gallery-nav prev" onClick={prevImage}>&#10094;</button>
            <div className="gallery-image-wrapper">
              <div 
                className="gallery-slider-track" 
                style={{ transform: `translateX(-${activeImageIndex * 100}%)` }}
              >
                {selectedService.galleryImages.map((img, idx) => (
                  <div key={idx} className="gallery-slide">
                    <img
                      src={img}
                      alt={`${selectedService.title} - ${idx + 1}`}
                      className="gallery-main-image"
                    />
                  </div>
                ))}
              </div>
            </div>
            <button className="gallery-nav next" onClick={nextImage}>&#10095;</button>
          </div>
          <div className="gallery-thumbnails">
            {selectedService.galleryImages.map((img, idx) => (
              <div
                key={idx}
                className={`gallery-thumb ${idx === activeImageIndex ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIndex(idx);
                }}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} />
              </div>
            ))}
          </div>
        </div>,
        document.body
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
        .signature-section {
          background-color: var(--bg-primary); /* Uses black theme */
          position: relative;
        }

        .signature-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 4rem;
        }

        .signature-subtitle {
          font-family: var(--font-sans);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--color-gold);
          display: block;
          margin-bottom: 0.75rem;
          font-weight: 600;
        }

        .signature-title {
          font-family: var(--font-serif);
          font-size: 3rem;
          color: #ffffff;
          margin: 0;
          font-weight: 400;
        }

        .signature-line {
          width: 33%;
          height: 1px;
          background-color: rgba(205, 168, 105, 0.2);
          margin-bottom: 1rem;
        }

        /* Card Layouts */
        .signature-grid-tall {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .signature-grid-wide {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        /* Card Base Styles */
        .signature-card {
          position: relative;
          border: 1px solid rgba(205, 168, 105, 0.15); /* Luxury border */
          overflow: hidden;
          background: var(--bg-secondary);
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
          cursor: pointer;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .card-tall .sig-image-container {
          aspect-ratio: 4/5;
        }

        .card-wide .sig-image-container {
          aspect-ratio: 16/9;
        }

        .sig-image-container {
          width: 100%;
          overflow: hidden;
        }

        .sig-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* Hover Effects */
        .signature-card:hover .sig-image {
          transform: scale(1.1);
        }

        .sig-gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 40%, transparent 100%);
          opacity: 0.6;
          transition: opacity 0.5s ease;
          pointer-events: none;
        }

        .signature-card:hover .sig-gradient-overlay {
          opacity: 0.85;
        }

        /* Content Styling */
        .sig-content {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 2.5rem;
          pointer-events: none;
        }

        .sig-card-title {
          font-family: var(--font-serif);
          font-size: 2rem;
          color: #ffffff;
          margin-bottom: 0.5rem;
          font-weight: 400;
        }

        .sig-card-desc {
          font-family: var(--font-sans);
          font-size: 1rem;
          color: #cccccc;
          margin: 0;
          opacity: 0;
          transform: translateY(15px);
          transition: all 0.5s ease;
        }

        .signature-card:hover .sig-card-desc {
          opacity: 1;
          transform: translateY(0);
        }
          
        /* Gallery Modal Styles */
        .gallery-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .gallery-close {
          position: absolute;
          top: 20px;
          right: 30px;
          background: none;
          border: none;
          color: white;
          font-size: 3rem;
          cursor: pointer;
          transition: color 0.3s;
          z-index: 10;
        }

        .gallery-close:hover {
          color: var(--color-gold);
        }

        .gallery-content {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          max-width: 90vw;
          max-height: 70vh;
          width: 100%;
        }

        .gallery-image-wrapper {
          width: 100%;
          height: 70vh;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          border-radius: 12px;
        }

        .gallery-slider-track {
          display: flex;
          height: 100%;
          width: 100%;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .gallery-slide {
          min-width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 1rem;
        }

        .gallery-main-image {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
          border-radius: 8px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 40px rgba(205, 168, 105, 0.05);
        }

        .gallery-nav {
          background: rgba(20, 20, 20, 0.6);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(205, 168, 105, 0.2);
          color: white;
          font-size: 1.5rem;
          padding: 1rem;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          z-index: 5;
        }

        .gallery-nav:hover {
          background: var(--color-gold);
          color: black;
          border-color: var(--color-gold);
          transform: scale(1.1);
        }

        .gallery-nav.prev {
          left: -70px;
        }

        .gallery-nav.next {
          right: -70px;
        }

        .gallery-thumbnails {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          overflow-x: auto;
          max-width: 90vw;
          padding-bottom: 1rem;
        }

        .gallery-thumb {
          width: 80px;
          height: 60px;
          flex-shrink: 0;
          cursor: pointer;
          border: 2px solid transparent;
          border-radius: 4px;
          overflow: hidden;
          transition: border-color 0.3s;
        }

        .gallery-thumb.active {
          border-color: var(--color-gold);
        }

        .gallery-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.6;
          transition: opacity 0.3s;
        }

        .gallery-thumb.active img, .gallery-thumb:hover img {
          opacity: 1;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .signature-grid-tall, .signature-grid-wide {
            grid-template-columns: repeat(2, 1fr);
          }
          .signature-line {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .signature-grid-tall, .signature-grid-wide {
            grid-template-columns: 1fr;
          }
          .signature-title {
            font-size: 2.25rem;
          }
          .sig-content {
            padding: 1.5rem;
          }
          .sig-card-title {
            font-size: 1.5rem;
          }
          .gallery-nav {
            background: rgba(0,0,0,0.5);
            width: 40px;
            height: 40px;
            font-size: 1.2rem;
          }
          .gallery-nav.prev {
            left: 10px;
          }
          .gallery-nav.next {
            right: 10px;
          }
        }
      `}} />
    </section>
  );
}
