import React, { useRef, useState, useEffect, useCallback } from 'react';
import { FaExternalLinkAlt, FaGithub, FaChevronLeft, FaChevronRight, FaRocket } from 'react-icons/fa';
import './Projects.css';
import civicfixImg from './assets/civicfixxx.png';
import tasteHealthImg from './assets/tasteNhealthh.png';
import readifyImg from './assets/readifyy.png';
import LegendNeverDieImg from './assets/legend.png';

const Projects = () => {
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);

  const projectList = [
    {
      id: '01',
      title: 'Civic Fix',
      category: 'FULL-STACK WEB APP',
      description: 'Online shopping platform featuring dynamic cart management and seamless checkout flow.',
      image: civicfixImg,
      fitMode: 'contain',
      tech: ['React', 'Tailwind', 'Node.js', 'MongoDB'],
      liveLink: 'https://civic-fix-g21j.vercel.app/',
      githubLink: 'https://github.com/AreebaRabel',
    },
    {
      id: '02',
      title: 'Taste & Health',
      category: 'UI/UX & FRONTEND',
      description: 'Healthy food ordering and nutrition tracking web app with clean dark mode aesthetics.',
      image: tasteHealthImg,
      fitMode: 'contain',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      liveLink: 'https://bismah-maher.github.io/my-react-website/',
      githubLink: 'https://github.com/AreebaRabel',
    },
    {
      id: '03',
      title: 'Readify',
      category: 'FULL-STACK LIBRARY APP',
      description: 'Comprehensive library management dashboard featuring real-time book tracking, member management, and automated transaction logs.',
      image: readifyImg,
      fitMode: 'contain',
      tech: ['React', 'Tailwind', 'Node.js', 'MongoDB'],
      liveLink: 'https://your-project-3.vercel.app',
      githubLink: 'https://github.com/AreebaRabel',
    },
    {
      id: '04',
      title: 'LegendNeverDie',
      category: 'Game',
      description: 'Fast-paced action browser game featuring character-driven combat, score tracking, and responsive controls.',
      image: LegendNeverDieImg,
      fitMode: 'cover',
      tech: ['HTML5', 'JavaScript', 'CSS3'],
      liveLink: 'https://bismah-maher.github.io/TeenTitansGo/',
      githubLink: 'https://github.com/AreebaRabel',
    },
  ];

  const updateScrollButtons = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons]);

  // Scroll handler for arrow buttons
  const scroll = (direction) => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = Math.max(320, clientWidth * 0.75);
      sliderRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        {/* Section Header */}
        <div className="projects-header">
          <span className="section-tag">03 / SELECTED WORK</span>
          <h2 className="projects-heading">
            FEATURED <span className="highlight">PROJECTS</span>
          </h2>
          <div className="wavy-underline"></div>
        </div>

        {/* Slider Wrapper with Side-Mounted Arrows */}
        <div className="projects-slider-wrapper">
          {canScrollLeft && (
            <button
              type="button"
              className="nav-arrow-btn nav-arrow-left"
              onClick={() => scroll('left')}
              aria-label="Scroll Left"
            >
              <FaChevronLeft />
            </button>
          )}

          <div
            className="projects-slider"
            ref={sliderRef}
            onScroll={updateScrollButtons}
          >
            {projectList.map((project) => (
              <div className="project-card" key={project.id}>
                {/* Image Preview */}
                <div className="project-image-wrapper">
                  <span className="project-number">{project.id}</span>
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`project-image project-image--${project.fitMode}`}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x220/111822/f39c12?text=Project+Preview';
                    }}
                  />
                  <div className="project-image-overlay">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overlay-live-btn"
                    >
                      View Live <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>

                {/* Card Content */}
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  {/* Tech Stack Pills */}
                  <div className="project-tech-stack">
                    {project.tech.map((item, i) => (
                      <span key={i} className="tech-pill">{item}</span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="project-actions">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="live-demo-btn"
                    >
                      Live <FaExternalLinkAlt className="btn-icon" />
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="github-link-btn"
                      aria-label="Source Code"
                    >
                      <FaGithub /> Code
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {/* Compact More Coming Soon Card */}
            <div className="project-card project-card--coming-soon">
              <div className="coming-soon-content">
                <div className="coming-soon-icon">
                  <FaRocket />
                </div>
                <span className="coming-soon-tag">SOON</span>
                <h3 className="project-title">More Coming Soon</h3>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="nav-arrow-btn nav-arrow-right"
            onClick={() => scroll('right')}
            aria-label="Scroll Right"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;