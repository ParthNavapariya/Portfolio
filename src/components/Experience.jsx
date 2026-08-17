import React from 'react';

export default function Experience() {
  const experiences = [
    {
      date: '2026 – Running',
      title: 'Backend Developer (Python)',
      company: 'Tops Technology',
      description: 'Working as a Backend Developer with Python, building robust server-side applications, REST APIs, and database integrations. Gaining hands-on industry experience in real-world projects.',
      type: 'work',
    },
    {
      date: '2026 – Running',
      title: 'B.Tech – Computer Engineering',
      company: 'Swarrnim Startup & Innovation University',
      description: 'Currently pursuing Bachelor of Technology in Computer Engineering. Deepening knowledge in advanced programming, system design, networking, and software engineering principles.',
      type: 'education',
    },
    {
      date: '2022 – 2025',
      title: 'Diploma – Computer Engineering',
      company: 'Gujarat Technological University (GTU)',
      description: 'Completed Diploma in Computer Engineering with focus on programming fundamentals, data structures, web technologies, database management, and practical software development.',
      type: 'education',
    },
  ];

  return (
    <section className="experience-section section-padding" id="experience">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag">// CAREER</span>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">My professional journey and qualifications.</p>
          <div className="title-underline"></div>
        </div>

        <div className="timeline">
          {experiences.map((item, index) => (
            <div key={index} className={`timeline-item reveal-on-scroll card-anim-${index + 1}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span className="timeline-date">{item.date}</span>
                  <span style={{
                    fontSize: '0.7rem',
                    padding: '2px 10px',
                    borderRadius: '20px',
                    background: item.type === 'work' ? 'rgba(99,102,241,0.2)' : 'rgba(34,197,94,0.15)',
                    color: item.type === 'work' ? '#818cf8' : '#4ade80',
                    border: `1px solid ${item.type === 'work' ? '#6366f1' : '#22c55e'}`,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>
                    {item.type === 'work' ? '📜 Course / Certification' : '🎓 Education'}
                  </span>
                </div>
                <h3 className="timeline-title">{item.title}</h3>
                <h4 className="timeline-company">{item.company}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

