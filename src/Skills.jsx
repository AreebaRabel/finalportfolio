import React, { useState } from 'react';
import { 
  FaHtml5, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma, FaDatabase, FaCss3Alt 
} from 'react-icons/fa';
import { 
  SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress, SiMongodb, SiVite, SiPostman, SiBootstrap 
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const [showAll, setShowAll] = useState(false);

  const marqueeSkills = [
    "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", 
    "Next.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", 
    "Git & GitHub", "UI/UX Design", "Figma", "Redux Toolkit", "REST APIs"
  ];

  return (
    <section className="skills-section" id="skills">
      {/* Moving Marquee Ticker */}
      <div className="skills-marquee-container">
        <div className="skills-marquee-track">
          {marqueeSkills.concat(marqueeSkills).map((skill, index) => (
            <span key={index} className="marquee-item">
              <span className="marquee-dot">✦</span> {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="skills-container">
        {/* Section Header */}
        <div className="skills-header">
          <span className="section-tag">02 / EXPERTISE</span>
          <h2 className="skills-heading">MY <span className="highlight">SKILLS</span></h2>
          <div className="wavy-underline"></div>
        </div>

        {/* 3 Cards in One Row (Initial View) */}
        <div className="skills-grid">
          {/* Card 1 */}
          <div className="skill-card">
            <div className="skill-icons-row">
              <span className="icon-badge html"><FaHtml5 /></span>
              <span className="icon-badge js"><FaJs /></span>
              <span className="icon-badge ts"><SiTypescript /></span>
              <span className="icon-badge react"><FaReact /></span>
              <span className="icon-badge next"><SiNextdotjs /></span>
            </div>
            <h3>Front-End Development</h3>
            <p>Building engaging and user-friendly web interfaces using modern frameworks.</p>
          </div>

          {/* Card 2 */}
          <div className="skill-card">
            <div className="skill-icons-row">
              <span className="icon-badge css"><FaCss3Alt /></span>
              <span className="icon-badge tailwind"><SiTailwindcss /></span>
              <span className="icon-badge bootstrap"><SiBootstrap /></span>
            </div>
            <h3>Styling & Design</h3>
            <p>Crafting visually appealing and responsive designs with advanced styling tools.</p>
          </div>

          {/* Card 3 */}
          <div className="skill-card">
            <div className="skill-icons-row">
              <span className="icon-badge node"><FaNodeJs /></span>
              <span className="icon-badge express"><SiExpress /></span>
            </div>
            <h3>Back-End Development</h3>
            <p>Developing robust server-side logic and APIs for dynamic web applications.</p>
          </div>
        </div>

        {/* Expandable Extra Skills Row (Shown on click) */}
        <div className={`expandable-skills-grid ${showAll ? 'open' : 'closed'}`}>
          {/* Card 4 */}
          <div className="skill-card">
            <div className="skill-icons-row">
              <span className="icon-badge db"><FaDatabase /></span>
              <span className="icon-badge mongo"><SiMongodb /></span>
            </div>
            <h3>Database Management</h3>
            <p>Designing databases to ensure secure and efficient data storage and retrieval.</p>
          </div>

          {/* Card 5 */}
          <div className="skill-card">
            <div className="skill-icons-row">
              <span className="icon-badge git"><FaGitAlt /></span>
              <span className="icon-badge github"><FaGithub /></span>
              <span className="icon-badge postman"><SiPostman /></span>
              <span className="icon-badge vite"><SiVite /></span>
            </div>
            <h3>Version Control & Tools</h3>
            <p>Effectively managing code and collaborating on projects with Git & tools.</p>
          </div>

          {/* Card 6 */}
          <div className="skill-card">
            <div className="skill-icons-row">
              <span className="icon-badge figma"><FaFigma /></span>
            </div>
            <h3>UI/UX Design</h3>
            <p>Designing intuitive and user-centric interfaces with wireframing and prototyping.</p>
          </div>
        </div>

        {/* Toggle Button */}
        <div className="skills-toggle-container">
          <button 
            className="explore-skills-btn" 
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'See Fewer ⌃' : 'Explore All Skills ↓'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Skills;