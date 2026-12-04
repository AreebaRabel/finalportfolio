import React, { useRef } from 'react';
import { FaExternalLinkAlt, FaGithub, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Projects.css';
import civicfixImg from './assets/civicfixxx.png';
import tasteHealthImg from './assets/tasteNhealthh.png';
import readifyImg from './assets/readifyy.png';

const Projects = () => {
  const sliderRef = useRef(null);

  const projectList = [
   {
      id: '01',
      title: 'Civic Fix',
      category: 'FULL-STACK WEB APP',
      description: 'Online shopping platform featuring dynamic cart management and seamless checkout flow.',
      image: civicfixImg, // 2. Use the imported variable (no quotes!)
      tech: ['React', 'Tailwind', 'Node.js', 'MongoDB'],
      liveLink: 'https://civic-fix-g21j.vercel.app/',
      githubLink: 'https://github.com/yourusername/project1',
    },
    {
      id: '02',
      title: 'Taste & Health',
      category: 'UI/UX & FRONTEND',
      description: 'Healthy food ordering and nutrition tracking web app with clean dark mode aesthetics.',
      image: tasteHealthImg,
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'Node.js'],
      liveLink: 'https://bismah-maher.github.io/my-react-website/',
      githubLink: 'https://github.com/yourusername/project2',
    },
   {
    id: '03',
    title: 'Readify',
    category: 'FULL-STACK LIBRARY APP',
    description: 'Comprehensive library management dashboard featuring real-time book tracking, member management, and automated transaction logs.',
    image: readifyImg,
    tech: ['React', 'Tailwind', 'Node.js', 'MongoDB'],
    liveLink: 'https://your-project-3.vercel.app',
    githubLink: 'https://github.com/yourusername/project3',
  },
    {
      id: '04',
      title: 'Task & Workflow Manager',
      category: 'PRODUCTIVITY TOOL',
      description: 'Collaborative kanban board application allowing teams to organize tasks and deadlines.',
      image: '/project4.png',
      tech: ['React', 'Redux', 'Express'],
      liveLink: 'https://your-project-4.vercel.app',
      githubLink: 'https://github.com/yourusername/project4',
    },
  ];

  // Scroll handler for arrow buttons
  const scroll = (direction) => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = clientWidth * 0.75;
      sliderRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        {/* Section Header with Arrow Navigation */}
        <div className="projects-header-row">
          <div className="projects-header">
            <span className="section-tag">03 / SELECTED WORK</span>
            <h2 className="projects-heading">
              FEATURED <span className="highlight">PROJECTS</span>
            </h2>
            <div className="wavy-underline"></div>
          </div>

          <div className="slider-nav-buttons">
            <button className="nav-arrow-btn" onClick={() => scroll('left')} aria-label="Scroll Left">
              <FaChevronLeft />
            </button>
            <button className="nav-arrow-btn" onClick={() => scroll('right')} aria-label="Scroll Right">
              <FaChevronRight />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Row for 4 Cards */}
        <div className="projects-slider" ref={sliderRef}>
          {projectList.map((project) => (
            <div className="project-card" key={project.id}>
              {/* Image Preview */}
              <div className="project-image-wrapper">
                <span className="project-number">{project.id}</span>
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x220/111822/f39c12?text=Project+Preview'; }}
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
        </div>
      </div>
    </section>
  );
};

export default Projects;