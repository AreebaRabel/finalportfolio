import React from 'react';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaGitAlt, FaGithub, FaFigma, FaDatabase
} from 'react-icons/fa';
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress,
  SiMongodb, SiVite, SiPostman, SiBootstrap
} from 'react-icons/si';
import './Skills.css';

const skillsData = [
  { name: 'HTML', icon: <FaHtml5 />, color: '#e34f26' },
  { name: 'CSS', icon: <FaCss3Alt />, color: '#264de4' },
  { name: 'JAVASCRIPT', icon: <FaJs />, color: '#f7df1e' },
  { name: 'TYPESCRIPT', icon: <SiTypescript />, color: '#3178c6' },
  { name: 'REACT', icon: <FaReact />, color: '#61dafb' },
  { name: 'NEXT.JS', icon: <SiNextdotjs />, color: '#FDE68A' },
  { name: 'TAILWIND', icon: <SiTailwindcss />, color: '#38bdf8' },
  { name: 'BOOTSTRAP', icon: <SiBootstrap />, color: '#7952b3' },
  { name: 'NODE.JS', icon: <FaNodeJs />, color: '#3c873a' },
  { name: 'EXPRESS', icon: <SiExpress />, color: '#FDE68A' },
  { name: 'MONGODB', icon: <SiMongodb />, color: '#47a248' },
  { name: 'DATABASE', icon: <FaDatabase />, color: '#3b82f6' },
  { name: 'GIT', icon: <FaGitAlt />, color: '#f05032' },
  { name: 'GITHUB', icon: <FaGithub />, color: '#FDE68A' },
  { name: 'POSTMAN', icon: <SiPostman />, color: '#ff6c37' },
  { name: 'VITE', icon: <SiVite />, color: '#646cff' },
  { name: 'FIGMA', icon: <FaFigma />, color: '#f24e1e' },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        {/* Section Header */}
        <div className="skills-header">
          <span className="header-line"></span>
          <span className="header-dot"></span>
          <h2 className="skills-heading">SKILLS</h2>
        </div>

        {/* Outer Dark Grid Box */}
        <div className="skills-box">
          <div className="skills-grid">
            {skillsData.map((skill, index) => (
              <div className="skill-card" key={index}>
                <div
                  className="skill-icon"
                  style={{ color: skill.color }}
                >
                  {skill.icon}
                </div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;