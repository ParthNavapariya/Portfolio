import React from 'react';
import { Globe, Terminal, Database, Wrench, Cpu } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Backend Development',
      icon: <Terminal size={24} className="category-icon" />,
      skills: [
        'Python', 'Django', 'REST API', 'FastAPI',
      ],
      featured: true,
    },
    {
      title: 'Frontend Development',
      icon: <Globe size={24} className="category-icon" />,
      skills: [
        'HTML', 'CSS', 'JavaScript', 'React',
      ],
    },
    {
      title: 'Databases',
      icon: <Database size={24} className="category-icon" />,
      skills: [
        'MySQL', 'SQL',
      ],
    },
    {
      title: 'Tools',
      icon: <Wrench size={24} className="category-icon" />,
      skills: [
        'Git & GitHub', 'VS Code', 'MySQL Workbench',
      ],
    },
    {
      title: 'AI Tools',
      icon: <Cpu size={24} className="category-icon" />,
      skills: [
        'ChatGPT', 'Cursor AI', 'Antigravity (Google)', 'GitHub Copilot', 'Google Gemini',
      ],
    },
  ];

  return (
    <section className="skills-section section-padding" id="skills">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag">// TECHNICAL SKILLS</span>
          <h2 className="section-title">My Skill Set</h2>
          <p className="section-subtitle">Technologies I use to build thoughtful, reliable full stack applications.</p>
          <div className="title-underline"></div>
        </div>

        <div className="skill-map">
          {skillCategories.map((category, index) => (
            <article
              key={category.title}
              className={`skill-map-card reveal-on-scroll card-anim-${(index % 4) + 1}${category.featured ? ' skill-map-card-featured' : ''}`}
            >
              <div className="category-header">
                {category.icon}
                <h3>{category.title}</h3>
              </div>

              <ul className="skill-pills">
                {category.skills.map((skill, sIdx) => (
                  <li
                    key={skill}
                    className="skill-pill"
                    style={{ animationDelay: `${sIdx * 0.08}s` }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

