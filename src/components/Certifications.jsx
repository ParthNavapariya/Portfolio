import React from 'react';
import { Award, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: 'NSDC Certificate',
      provider: 'National Skill Development Corporation (NSDC)',
      date: 'Sept 2026',
      description: 'Nationally recognized skill development certification issued by NSDC, validating professional competencies in the IT and software development domain.',
      status: 'Certification',
      certificate: 'https://drive.google.com/drive/folders/1AwwGxPiAjt9qtnHvxshGudrvWSnwaXiB?usp=sharing',
    },
    {
      title: 'TOPS Technology Certificate',
      provider: 'TOPS Technology',
      date: 'Sept 2026',
      description: 'Professional training certification from TOPS Technology, demonstrating hands-on skills in backend development with Python, Django, and REST API development.',
      status: 'Certification',
      certificate: 'https://drive.google.com/drive/folders/1AwwGxPiAjt9qtnHvxshGudrvWSnwaXiB?usp=sharing',
    },
    {
      title: 'Web Designing',
      provider: 'Vinayak Computer Academy',
      date: '2026 – Present',
      description: 'Training in creating clean, responsive websites with modern design principles and practical frontend development skills.',
      status: 'Certification',
      certificate: 'https://drive.google.com/file/d/1Mi3f6KOr5-feXOwbqTR4MK_62_UcHjZ6/view?usp=sharing',
    },
  ];

  return (
    <section className="certifications-section section-padding" id="certifications">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag">// LEARNING</span>
          <h2 className="section-title">Courses & Certifications</h2>
          <p className="section-subtitle">Professional training and credentials that support my development journey.</p>
          <div className="title-underline"></div>
        </div>

        <div className="certifications-grid">
          {certifications.map((certification, index) => (
            <article key={certification.title} className={`certification-card reveal-on-scroll card-anim-${index + 1}`}>
              <div className="certification-icon"><Award size={26} /></div>
              <div>
                 <div className="certification-meta">
                  <span>{certification.date}</span>
                  <span className="certification-status">{certification.status}</span>
                </div>
                <h3>{certification.title}</h3>
                <h4>{certification.provider}</h4>
                <p>{certification.description}</p>
                {certification.certificate && (
                  <a
                    className="certificate-link"
                    href={certification.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Certificate <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

