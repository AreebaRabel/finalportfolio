import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './About.css';

const AboutMe = () => {
  const headingRef = useRef(null);
  const underlineRef = useRef(null);
  const cardRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // GSAP Entrance Animation for Heading
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
      );

      // GSAP Animation for Underline/Accent line
      gsap.fromTo(
        underlineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.5 }
      );

      // GSAP Animation for Vertical Video Card
      gsap.fromTo(
        cardRef.current,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.4 }
      );

      // GSAP Stagger Animation for Description text
      gsap.fromTo(
        textRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.6 }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about-me-section">
      <div className="about-me-container">
        {/* Left Side: Vertical Video Card */}
        <div className="vertical-card" ref={cardRef}>
          <video
            className="card-video"
            src="/areebaclip.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="card-overlay-badge">01 / WHO I AM</div>
        </div>

        {/* Right Side: Content */}
        <div className="about-me-content">
          <div className="section-tag">01 / WHO I AM</div>
          <h2 className="about-heading" ref={headingRef}>
            ABOUT <span className="highlight">ME</span>
          </h2>
          <div className="wavy-underline" ref={underlineRef}></div>

          <div className="about-text-group" ref={textRef}>
            <p>
              I'm Areeba, a Full Stack MERN Developer specializing in building
              responsive, scalable, and functional web applications.
            </p>
            <p>
              My expertise spans front-end development, back-end architecture, API
              integration, and database management. I focus on creating efficient
              digital solutions with an emphasis on clean code, usability, and
              performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;