import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import TrustSection from '../components/TrustSection';
import HighlightServices from '../components/HighlightServices';
import AboutExperience from '../components/AboutExperience';
import OurStory from '../components/OurStory';
import ProcessSection from '../components/ProcessSection';
import PortfolioSection from '../components/PortfolioSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactQuote from '../components/ContactQuote';
import CallToActionBanner from '../components/CallToActionBanner';

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <AboutExperience />
      <OurStory />
      <HighlightServices />
      <TrustSection />
      {/* <ProcessSection /> */}
      <PortfolioSection />
      <TestimonialsSection />
      <ContactQuote />
      <CallToActionBanner />
    </>
  );
}
