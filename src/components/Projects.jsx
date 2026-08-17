import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Dhapu Organics',
      description: 'Factory Direct Organic Fertilizers — A professional e-commerce style website for an organic fertilizers brand. Showcases products, company values, and allows customers to explore factory-direct offerings.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/ParthNavapariya/Dhapu-Organics---Factory-Direct-Organic-Fertilizers',
      demo: 'https://dhapu-organicssssssss.netlify.app/',
    },
    {
      title: 'Manav Furniture',
      description: 'A modern furniture showcase website that helps visitors explore stylish pieces and create a comfortable, well-designed home.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/ParthNavapariya/Manav-Furniture-',
      demo: 'https://fabulous-macaron-9596a2.netlify.app/',
    },
    {
      title: 'SHOPKART',
      description: 'A Python console e-commerce application with user login, product browsing, search and filtering, cart management, checkout, and order history.',
      tags: ['Python', 'CLI', 'Data Structures'],
      github: 'https://github.com/ParthNavapariya/SHOPKART',
    },
  ];

  return (
    <section className="projects-section section-padding" id="projects">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag">// WORK</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">A selection of full-stack projects built with real-world use cases in mind.</p>
          <div className="title-underline"></div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`project-card reveal-on-scroll card-anim-${index + 1}`}
            >
              <div className="project-card-content">
                <div className="project-card-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-type-icon">&gt;_</span>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <i className="fa-brands fa-github"></i> GitHub
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link link-highlight">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

