import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import TargetAudienceSection from './components/TargetAudienceSection';
import ResultsSection from './components/ResultsSection';
import PCOptimizationSection from './components/PCOptimizationSection';
import CurriculumSection from './components/CurriculumSection';
import DetailsSection from './components/DetailsSection';
import FinalCTASection from './components/FinalCTASection';

const App: React.FC = () => {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <TargetAudienceSection />
        <ResultsSection />
        <PCOptimizationSection />
        <CurriculumSection />
        <DetailsSection />
        <FinalCTASection />
      </main>
    </>
  );
};

export default App;
