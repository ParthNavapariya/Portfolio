import React, { useState, useEffect } from 'react';
import { ExternalLink, Mail, ChevronDown, Database, Check, Sparkles } from 'lucide-react';

const ROLES = [
  'Full Stack Developer',
  'Python & Django Specialist',
  'Freelance Backend & API Architect',
  'React & Modern UI Developer',
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
        if (displayedText === currentRole) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-container">
        <div className="hero-content hero-anim-fade-up">
          <div className="status-badge pulse-badge">
            <span className="status-dot"></span>
            <span className="status-text">Available for work</span>
            <Sparkles size={14} className="sparkle-icon" />
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text text-glow">Parth</span> Navapariya
          </h1>

          <h2 className="hero-subtitle">
            <span className="typed-text">{displayedText}</span>
            <span className="typing-cursor">|</span>
          </h2>

          <p className="hero-description">
            I build end-to-end web applications — from pixel-perfect React UIs to robust Python & Django backends. Passionate about clean code, fast performance, and great user experiences.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary btn-animated">
              View Projects <ExternalLink size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary btn-animated">
              Contact Me <Mail size={18} />
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/ParthNavapariya"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="GitHub"
            >
              <i className="fa-brands fa-github"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/parth-navapariya-ba92992b4"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a
              href="mailto:parthnavapariya8@gmail.com"
              className="social-icon"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Hero Visual Card */}
        <div className="hero-visual hero-anim-scale">
          <div className="floating-badge badge-react">
            <code>&lt;React /&gt;</code>
          </div>
          <div className="floating-badge badge-python">
            <i className="fa-brands fa-python"></i> Python
          </div>
          <div className="floating-badge badge-mysql">
            <Database size={14} style={{ display: 'inline', marginRight: '4px' }} /> MySQL
          </div>
          <div className="floating-badge badge-django">
            <Check size={14} style={{ display: 'inline', marginRight: '4px' }} /> Django
          </div>

          <div className="profile-glass-card glow-card-effect">
            <div className="avatar-box avatar-animated">
              <span className="avatar-letter">PN</span>
            </div>
            <h3 className="profile-name">Parth Navapariya</h3>
            <p className="profile-role">AI & Full Stack Developer</p>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-down-indicator" aria-label="Scroll down to About section">
        <span>Scroll down</span>
        <ChevronDown size={18} />
      </a>
    </section>
  );
}

