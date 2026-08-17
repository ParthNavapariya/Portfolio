import React from 'react';
import { Code, Terminal, Database, Wrench } from 'lucide-react';

export default function About() {
  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag">// ABOUT ME</span>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-subtitle">A passionate Full Stack Developer who loves turning ideas into polished digital products.</p>
          <div className="title-underline"></div>
        </div>

        <div className="about-grid">
          <div className="about-text reveal-on-scroll">
            <p>
              I'm Parth Navapariya, a Full Stack Developer based in Ahmedabad, Gujarat. With a strong foundation in both frontend and backend technologies, I specialize in building responsive, performant web applications from the ground up.
            </p>
            <p>
              On the <strong>frontend</strong>, I craft clean, accessible UIs using <strong>React, HTML, CSS, and JavaScript</strong>. I care deeply about component design, responsiveness, and micro-interactions that delight users.
            </p>
            <p>
              On the <strong>backend</strong>, I build scalable REST APIs with <strong>Python, Django, and FastAPI</strong>, backed by <strong>MySQL and SQL</strong> databases. I value clean architecture, security, and thoughtful problem-solving.
            </p>
          </div>

          <div className="about-cards-grid">
            <div className="feature-card reveal-on-scroll card-anim-1">
              <div className="card-icon"><Code size={28} /></div>
              <h3>Frontend</h3>
              <p>React, HTML, CSS, JavaScript</p>
            </div>
            <div className="feature-card reveal-on-scroll card-anim-2">
              <div className="card-icon"><Terminal size={28} /></div>
              <h3>Backend</h3>
              <p>Python, Django, FastAPI, REST APIs</p>
            </div>
            <div className="feature-card reveal-on-scroll card-anim-3">
              <div className="card-icon"><Database size={28} /></div>
              <h3>Database</h3>
              <p>MySQL, SQL, PostgreSQL</p>
            </div>
            <div className="feature-card reveal-on-scroll card-anim-4">
              <div className="card-icon"><Wrench size={28} /></div>
              <h3>Tools</h3>
              <p>Git, GitHub, VS Code, MySQL Workbench</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

