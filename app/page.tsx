'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/lp/sections/Header';
import HeroSection from '@/components/lp/sections/HeroSection';
import AboutSection from '@/components/lp/sections/AboutSection';
import TeamSection from '@/components/lp/sections/TeamSection';
import FeaturesSection from '@/components/lp/sections/FeaturesSection';
import AchievementsSection from '@/components/lp/sections/AchievementsSection';
import CompanySection from '@/components/lp/sections/CompanySection';
import RecruitmentSection from '@/components/lp/sections/RecruitmentSection';
import FAQSection from '@/components/lp/sections/FAQSection';
import FinalCTASection from '@/components/lp/sections/FinalCTASection';
import Footer from '@/components/lp/sections/Footer';
import Modal from '@/components/lp/ui/Modal';
import { useScrollAnimation } from '@/hooks/lp/useScrollAnimation';
import { useMouseTrail } from '@/hooks/lp/useMouseTrail';
import { useParticles } from '@/hooks/lp/useParticles';
import { useHoverEffect } from '@/hooks/lp/useHoverEffect';
import { injectGlobalStyles } from '@/utils/lp/styles';

export default function LandingPage() {
  const [showPopup, setShowPopup] = useState(false);

  const handleCTAClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open('https://forms.gle/n2zor6VJRQgMtrdx6', '_blank');
  };

  const handleCompanyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open('mailto:contact@gakuse.ai?subject=企業・教育機関連携のご相談', '_blank');
  };

  const handleSponsorClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open('mailto:contact@gakuse.ai?subject=協賛・支援のご相談', '_blank');
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  // Initialize all effects
  useScrollAnimation();
  useMouseTrail();
  useParticles();
  useHoverEffect();

  // Inject global styles
  useEffect(() => {
    injectGlobalStyles();
  }, []);

  return (
    <div className="font-sans min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />
      <HeroSection 
        onCTAClick={handleCTAClick}
        onCompanyClick={handleCompanyClick}
        onSponsorClick={handleSponsorClick}
      />
      <AboutSection onCTAClick={handleCTAClick} />
      <TeamSection />
      <FeaturesSection onCTAClick={handleCTAClick} />
      <AchievementsSection />
      <CompanySection />
      <RecruitmentSection onCTAClick={handleCTAClick} />
      <FAQSection />
      <FinalCTASection 
        onCTAClick={handleCTAClick}
        onCompanyClick={handleCompanyClick}
        onSponsorClick={handleSponsorClick}
      />
      <Footer />
      <Modal isOpen={showPopup} onClose={closePopup} />
    </div>
  );
}