import React, { useState } from 'react';
import { Mail, MapPin, Briefcase, Send, Check } from 'lucide-react';

const WHATSAPP_NUMBER = '919574155158';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    const text =
      `📩 *New Portfolio Message*%0A` +
      `-----------------------------%0A` +
      `👤 *Name:* ${formData.name}%0A` +
      `📧 *Email:* ${formData.email}%0A` +
      `💬 *Message:* ${formData.message}`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

    setTimeout(() => {
      setStatus('sent');
      window.open(waUrl, '_blank');
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setStatus('idle');
      }, 3000);
    }, 800);
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <span className="section-tag">// GET IN TOUCH</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">Have a project in mind or want to collaborate? Feel free to reach out!</p>
          <div className="title-underline"></div>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card reveal-on-scroll card-anim-1">
              <div className="contact-icon pulse-icon"><Mail size={24} /></div>
              <div>
                <h4>Email</h4>
                <p>
                  <a href="mailto:parthnavapariya8@gmail.com" style={{ color: 'inherit' }}>
                    parthnavapariya8@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-card reveal-on-scroll card-anim-2">
              <div className="contact-icon pulse-icon"><MapPin size={24} /></div>
              <div>
                <h4>Location</h4>
                <p>Ahmedabad, Gujarat</p>
              </div>
            </div>

            <div className="contact-card reveal-on-scroll card-anim-3">
              <div className="contact-icon pulse-icon"><Briefcase size={24} /></div>
              <div>
                <h4>Status</h4>
                <p>Open to Full-Time &amp; Freelance Projects</p>
              </div>
            </div>
          </div>

          <form className="contact-form reveal-on-scroll card-anim-2" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                required
                placeholder="Parth Navapariya"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                required
                placeholder="parth@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="5"
                required
                placeholder="Hi Parth, I'd like to discuss a project..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block btn-animated"
              disabled={status !== 'idle'}
              style={{ background: status === 'sent' ? '#22C55E' : '' }}
            >
              {status === 'idle' && <>Send via WhatsApp <Send size={18} /></>}
              {status === 'sending' && <>Opening WhatsApp...</>}
              {status === 'sent' && <>Message Sent! <Check size={18} /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

