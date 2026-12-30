import { useState } from 'react';
import './Hero.css';
import areebaImg from './assets/areebaa.png';
import ContactModal from './ContactModal';

import {
  FaLinkedinIn,
  FaGithub,
  FaBars,
  FaTimes
} from 'react-icons/fa';

import { SiFiverr } from 'react-icons/si';

function Hero() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleGetInTouchClick = () => {
    setIsContactOpen(true);
    setIsMenuOpen(false);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <section className="hero-section" id="home">

      {/* NAVBAR */}
      <header className="hero-navbar">
        <button
          type="button"
          className="burger-btn"
          aria-label="Toggle Menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`nav-links-group ${isMenuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#about" onClick={closeMenu}>ABOUT ME</a>
          <a href="#skills" onClick={closeMenu}>SKILLS</a>
          <a href="#projects" onClick={closeMenu}>PROJECTS</a>
          <a href="#contact" onClick={closeMenu}>CONTACT</a>
        </div>

        <div className="nav-top-buttons">
          <a
            href="/Areeba-Rabel-Resume.pdf"
            className="btn-top-outline"
            download
          >
            Resume
          </a>

          <button
            type="button"
            className="btn-top-solid"
            onClick={handleGetInTouchClick}
          >
            Get in Touch
          </button>
        </div>
      </header>

      {/* HERO DISPLAY */}
      <div className="hero-center-stage">
        <div className="portfolio-title-base">
          <span className="text-solid">PORT</span>
          <span className="text-hidden">FOLI</span>
          <span className="text-solid">O</span>
        </div>

        <div className="hero-portrait-container">
          <img
            src={areebaImg}
            alt="Areeba Portrait"
            className="hero-portrait-img"
          />
        </div>

        <div className="portfolio-title-overlay">
          <span className="text-spacer">PORT</span>
          <span className="text-outlined">FOLI</span>
          <span className="text-spacer">O</span>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="hero-bottom-bar">

        <div className="hero-social-links">
          <a
  href="https://www.linkedin.com/in/areeba-rabel-fullstack-mern-dev/"
  target="_blank"
  rel="noopener noreferrer"
  title="LinkedIn"
>
  <FaLinkedinIn />
</a>

          <a
            href="https://github.com/AreebaRabel"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.fiverr.com/YOUR-USERNAME"
            target="_blank"
            rel="noreferrer"
            aria-label="Fiverr"
          >
            <SiFiverr />
          </a>
        </div>
      </footer>

      {/* CONTACT MODAL */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

    </section>
  );
}

export default Hero;