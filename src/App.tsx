import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhatIBuild } from './components/WhatIBuild';
import { WorkflowSection } from './components/WorkflowSection';
import { WhyAutomation } from './components/WhyAutomation';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { SkillsCertifications } from './components/SkillsCertifications';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#080808] text-[#e0e0e0] selection:bg-[#00f2ff]/20 selection:text-[#00f2ff] font-sans transition-colors duration-300 relative">
        {/* Top Fixed Blurred Navbar */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative">
          {/* 1. Hero Section */}
          <Hero />

          {/* 2. About Section */}
          <About />

          {/* 3. What I Build Section (6 Interactive Cards) */}
          <WhatIBuild />

          {/* 4. Interactive Recruitment Automation Workflow (9 Steps) */}
          <WorkflowSection />

          {/* 5. Why AI Automation & Before/After Comparison */}
          <WhyAutomation />

          {/* 6. Projects & Systems in Progress */}
          <Projects />

          {/* 7. Experience Timeline & Education */}
          <Experience />

          {/* 8. Skills Arsenal & Certifications */}
          <SkillsCertifications />

          {/* 9. High-Impact CTA Banner */}
          <CtaSection />

          {/* 10. Direct Contact Form & Mailto Builder */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Back To Top Floating Action */}
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

