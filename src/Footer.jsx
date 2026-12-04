import React, { useState } from 'react';
import { FaLinkedinIn, FaGithub, FaGlobe, FaTimes, FaPaperPlane } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import './Footer.css';

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [subStatus, setSubStatus] = useState('');

  // Handle direct contact email submission via Web3Forms
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('Sending...');
    const formData = new FormData(e.target);
    formData.append("access_key", "44338d03-baeb-4aee-9db2-ce94c23589f9");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setFormStatus('Message sent successfully! 🎉');
        e.target.reset();
        setTimeout(() => {
          setIsModalOpen(false);
          setFormStatus('');
        }, 2000);
      } else {
        setFormStatus('Something went wrong.');
      }
    } catch {
      setFormStatus('Error sending message.');
    }
  };

  // Handle newsletter subscription
  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSubStatus('Subscribing...');
    const formData = new FormData(e.target);
    formData.append("access_key", "44338d03-baeb-4aee-9db2-ce94c23589f9");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setSubStatus('Subscribed! 🎉');
        e.target.reset();
        setTimeout(() => setSubStatus(''), 3000);
      } else {
        setSubStatus('Try again.');
      }
    } catch {
      setSubStatus('Error.');
    }
  };

  return (
    <footer className="footer-section" id="contact">
      {/* Top Half: Let's Talk CTA Section */}
      <div className="footer-cta-container">
        <div className="footer-cta-left">
          <span className="footer-top-tag">That's all for now.</span>
          <h2 className="footer-main-heading">
            Got a project in mind? <br />
            <span className="highlight-text">Let’s talk</span>
          </h2>

          <div className="footer-info-row">
            <div className="info-block">
              <span className="info-label">EMAIL:</span>
              <a href="mailto:rabelareeba@gmail.com" className="info-value">rabelareeba@gmail.com</a>
            </div>
            <div className="info-block">
              <span className="info-label">PHONE</span>
              <span className="info-value">+92 3XXXXXXXXX</span>
            </div>
          </div>
        </div>

        <div className="footer-cta-right">
          <button className="round-cta-btn" onClick={() => setIsModalOpen(true)}>
            <span className="cta-btn-text">Get in touch</span>
            <div className="cta-btn-ring"></div>
          </button>
        </div>
      </div>

      {/* Bottom Half: Multi-Column Footer Links */}
      <div className="footer-links-container">
        {/* Column 1: Brand & Newsletter */}
        <div className="footer-col brand-col">
          <h2 className="footer-logo">AREEBA<span className="dot">.</span></h2>
          <p className="footer-tagline">Front-End Developer & UI/UX Designer</p>
          
          <div className="newsletter-box">
            <h4>Stay Updated</h4>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input type="hidden" name="to_email" value="rabelareeba@gmail.com" />
              <div className="input-group">
                <input type="email" name="email" required placeholder="Enter your email" />
                <button type="submit" className="subscribe-btn">Subscribe</button>
              </div>
              {subStatus && <span className="sub-status">{subStatus}</span>}
            </form>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="footer-col">
          <h3>Navigation</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Me</a></li>
            <li><a href="#skills">Expertise</a></li>
            <li><a href="#projects">Projects</a></li>
          </ul>
        </div>

        {/* Column 3: Profiles / Helpful Links */}
        <div className="footer-col">
          <h3>Profiles</h3>
          <ul>
            <li><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href="https://upwork.com" target="_blank" rel="noreferrer">Upwork</a></li>
            <li><a href="https://fiverr.com" target="_blank" rel="noreferrer">Fiverr</a></li>
          </ul>
        </div>

        {/* Column 4: Services */}
        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li><span>Web Development</span></li>
            <li><span>UI/UX Prototyping</span></li>
            <li><span>React SPA Apps</span></li>
            <li><span>GSAP Animations</span></li>
          </ul>
        </div>

        {/* Column 5: Contact Us */}
        <div className="footer-col contact-col">
          <h3>Contact Us</h3>
          <p className="contact-info">📞 +92 3XXXXXXXXX</p>
          <p className="contact-info">✉️ rabelareeba@gmail.com</p>

          <div className="footer-socials">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn"><FaLinkedinIn /></a>
            <a href="https://github.com" target="_blank" rel="noreferrer" title="GitHub"><FaGithub /></a>
            <a href="https://upwork.com" target="_blank" rel="noreferrer" title="Upwork"><FaGlobe /></a>
            <a href="https://fiverr.com" target="_blank" rel="noreferrer" title="Fiverr"><SiFiverr /></a>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom-bar">
        <p>© 2026 Areeba. All Rights Reserved.</p>
        <div className="footer-bottom-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>
      </div>

      {/* GET IN TOUCH POPUP MODAL WITH BACKGROUND BLUR */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
              <FaTimes />
            </button>
            
            <div className="modal-header">
              <h3>Let's Work Together</h3>
              <p>Send a message directly to <strong>rabelareeba@gmail.com</strong></p>
            </div>

            <form onSubmit={handleContactSubmit} className="modal-form">
              <input type="hidden" name="to_email" value="rabelareeba@gmail.com" />
              
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" name="name" required placeholder="John Doe" />
              </div>

              <div className="form-group">
                <label>Your Email</label>
                <input type="email" name="email" required placeholder="john@example.com" />
              </div>

              <div className="form-group">
                <label>Your Message</label>
                <textarea name="message" rows="4" required placeholder="Tell me about your project..."></textarea>
              </div>

              <button type="submit" className="modal-submit-btn">
                Send Message <FaPaperPlane />
              </button>

              {formStatus && <p className="form-status-msg">{formStatus}</p>}
            </form>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;