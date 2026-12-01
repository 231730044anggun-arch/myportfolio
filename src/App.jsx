import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import GardenBentoSection from './components/GardenBentoSection';
import SkillsEnvelopeSection from './components/SkillsEnvelopeSection';
import ProjectFolioSection from './components/ProjectFolioSection';
import NotebookSection from './components/NotebookSection';
import CertificatesSection from './components/CertificatesSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F2] text-[#3A3D39]">
        <Navbar />
        <main>
          <HeroSection />
          <GardenBentoSection />
          <SkillsEnvelopeSection />
          <ProjectFolioSection />
          <NotebookSection />
          <CertificatesSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
