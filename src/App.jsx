import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import ServiceDetailView from './components/ServiceDetailView';
import StoryView from './components/StoryView';
import Testimonials from './components/Testimonials';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  const [selectedService, setSelectedService] = useState(null);
  const [showStory, setShowStory] = useState(false);

  // Handle Theme Change
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Force scroll to top on refresh/mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleNavigation = (sectionId) => {
    setCurrentSection(sectionId);
    setSelectedService(null);
    setShowStory(false);

    // Smooth scroll to section
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleServiceClick = (service) => {
    setSelectedService(service);
  };

  const handleCloseService = () => {
    setSelectedService(null);
  };

  const handleLearnMore = () => {
    setShowStory(true);
  };

  const handleCloseStory = () => {
    setShowStory(false);
  };

  return (
    <div className="font-sans antialiased text-gray-900 bg-white dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300 min-h-screen">
      <Navbar onNavigate={handleNavigation} theme={theme} toggleTheme={toggleTheme} />

      <main>
        {showStory ? (
          <StoryView onClose={handleCloseStory} />
        ) : selectedService ? (
          <ServiceDetailView
            service={selectedService}
            onBack={handleCloseService}
            onHome={() => handleNavigation('home')}
          />
        ) : (
          <>
            <Hero onLearnMore={handleLearnMore} />
            <Services onServiceClick={handleServiceClick} />
            <About />
            <Testimonials />
            <Contact />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigation} />

      {/* Floating Action Buttons */}
      <FloatingButtons />
    </div>
  );
}

export default App;
