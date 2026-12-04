import React, { useState } from 'react';
import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Footer from './Footer';
import ContactModal from './ContactModal';
import './App.css';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="app-container">
      {/* Pass the opener function down to Hero so the button works */}
      <Hero onOpenContact={() => setIsContactOpen(true)} />
      <About />
      <Skills />
      <Projects />
      <Footer />

      {/* Global Modal sits at the very root level */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </div>
  );
}

export default App;