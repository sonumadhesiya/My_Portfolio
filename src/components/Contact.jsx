import { useEffect, useRef } from 'react';
import './Contact.css';

const contacts = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Sonu Madhesiya',
    href: 'https://www.linkedin.com/in/sonu-madhesiya-898755314/',
    gradient: 'linear-gradient(135deg, #0077B5, #00a0dc)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@sonumadhesiya',
    href: 'https://github.com/sonumadhesiya',
    gradient: 'linear-gradient(135deg, #24292e, #586069)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"/>
      </svg>
    ),
  },
  {
    id: 'twitter',
    label: 'Twitter / X',
    handle: '@Madheshiya209',
    href: 'https://x.com/Madheshiya209',
    gradient: 'linear-gradient(135deg, #000000, #333333)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    id: 'gmail',
    label: 'Gmail',
    handle: 'madheshiyas117@gmail.com',
    href: 'mailto:madheshiyas117@gmail.com',
    gradient: 'linear-gradient(135deg, #EA4335, #FBBC05)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-in-up').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="section contact-section" ref={sectionRef}>
      <div className="bg-blob contact-blob-1" />
      <div className="bg-blob contact-blob-2" />
      <div className="container">
        <h2 className="section-title fade-in-up">Let's Connect</h2>
        <div className="section-divider fade-in-up delay-100" />
        <p className="section-subtitle fade-in-up delay-200">
          I'm always open to new opportunities, collaborations, and interesting conversations.
          Let's build something great together!
        </p>

        {/* Status Badge */}
        <div className="available-badge fade-in-up delay-300">
          <span className="available-pulse" />
          <span>🚀 Available for Full-time / Freelance Work</span>
        </div>

        {/* Contact Cards */}
        <div className="contact-cards fade-in-up delay-400">
          {contacts.map(c => (
            <a
              key={c.id}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="contact-card glass-card"
              id={`contact-${c.id}-btn`}
            >
              <div className="contact-icon-wrap" style={{ background: c.gradient }}>
                {c.icon}
              </div>
              <div className="contact-info">
                <span className="contact-platform">{c.label}</span>
                <span className="contact-handle">{c.handle}</span>
              </div>
              <div className="contact-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                  <polyline points="15,3 21,3 21,9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Quote */}
        <div className="contact-quote fade-in-up delay-600">
          <p className="quote-text">
            "Great things are never done by one person. They're done by a team of people."
          </p>
          <span className="quote-author">— Steve Jobs</span>
        </div>
      </div>
    </section>
  );
}