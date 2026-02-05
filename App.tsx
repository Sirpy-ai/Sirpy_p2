
import React, { useState } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Skills from './components/Skills.tsx';
import Projects from './components/Projects.tsx';
import ExperienceTimeline from './components/ExperienceTimeline.tsx';
import CareerFocus from './components/CareerFocus.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import TechnicalSummary from './components/TechnicalSummary.tsx';
import LearningJourney from './components/LearningJourney.tsx';
import SystemError from './components/SystemError.tsx';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);

  const triggerError = () => setShowError(true);
  const clearError = () => setShowError(false);

  return (
    <div className="relative min-h-screen bg-background text-white selection:bg-primary selection:text-background">
      {/* Background Decor */}
      <div className="fixed inset-0 bg-grid-pattern bg-[length:60px_60px] pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(37,192,244,0.05)_0%,_transparent_70%)] pointer-events-none z-0" />

      <Navbar onDownloadLogs={triggerError} />

      <main className="relative z-10">
        <Hero onInitiate={triggerError} />
        
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 space-y-48 py-20">
          <TechnicalSummary />
          <Skills activeCategory={activeCategory} />
          <CareerFocus onSelectCategory={setActiveCategory} activeCategory={activeCategory} />
          <Projects />
          <ExperienceTimeline />
          <LearningJourney />
          <Contact />
        </div>
      </main>

      <Footer />

      {showError && <SystemError onCancel={clearError} onTryAgain={clearError} />}
    </div>
  );
};

export default App;
