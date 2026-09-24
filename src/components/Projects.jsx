import { useEffect, useRef } from 'react';
import './Projects.css';

const projects = [
  {
    id: 'ar-automations',
    title: 'Ritual Testnet Wallet',
    description:
      'A Web3 wallet application built with React and ethers.js that enables users to connect their MetaMask wallet and interact with the Ritual Testnet. It provides a simple interface for wallet connectivity, blockchain transactions, and testnet interactions.',
    tech: ['React.js', 'CSS', 'JavaScript', 'ethers.js', 'MetaMask', 'Ritual Testnet'],
    live: 'https://ritual-testnet-dywl.vercel.app/',
    github: 'https://github.com/sonumadhesiya',
    gradient: 'linear-gradient(135deg, #00d4ff20, #3b82f620)',
    accentColor: '#00d4ff',
    emoji: '🤖',
    badge: 'Live',
  },
  {
    id: 'devconnect',
    title: 'DevConnect',
    description:
      'A MERN-based developer networking platform where developers can create profiles, connect with peers, share projects, and collaborate. Features full authentication with JWT, real-time features, and a modern glassmorphism UI.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://devconnectsonu.vercel.app/',
    github: 'https://github.com/sonumadhesiya',
    gradient: 'linear-gradient(135deg, #7c3aed20, #ec489920)',
    accentColor: '#7c3aed',
    emoji: '👨‍💻',
    badge: 'MERN',
  },
];

export default function Projects() {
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
    <section id="projects" className="section projects-section" ref={sectionRef}>
      <div className="bg-blob projects-blob" />
      <div className="container">
        <h2 className="section-title fade-in-up">Featured Projects</h2>
        <div className="section-divider fade-in-up delay-100" />
        <p className="section-subtitle fade-in-up delay-200">
          A selection of real-world applications I've built — from business platforms to developer tools.
        </p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              className={`project-card glass-card fade-in-up delay-${(i + 3) * 100}`}
              key={p.id}
              id={`project-${p.id}`}
              style={{ '--project-accent': p.accentColor }}
            >
              {/* Preview Banner */}
              <div className="project-preview" style={{ background: p.gradient }}>
                <div className="project-preview-inner">
                  <span className="project-emoji">{p.emoji}</span>
                  <span className="project-preview-url">{p.live.replace('https://', '').replace('/', '')}</span>
                </div>
                <div className="project-lines">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <div key={j} className="project-line" style={{ width: `${40 + j * 12}%`, opacity: 0.06 + j * 0.02 }} />
                  ))}
                </div>
                <span className={`project-badge ${p.badge === 'Live' ? 'badge-live' : 'badge-mern'}`}>
                  {p.badge === 'Live' && <span className="live-dot" />}
                  {p.badge}
                </span>
              </div>

              {/* Content */}
              <div className="project-content">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>

                <div className="project-tags">
                  {p.tech.map(t => (
                    <span className="tag" key={t} style={{ color: p.accentColor, borderColor: `${p.accentColor}40`, background: `${p.accentColor}10` }}>{t}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary project-btn"
                    id={`${p.id}-live-btn`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                      <polyline points="15,3 21,3 21,9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    Live Demo
                  </a>
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline project-btn"
                      id={`${p.id}-github-btn`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"/>
                      </svg>
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="projects-cta fade-in-up delay-600">
          <p className="projects-cta-text">More projects on GitHub →</p>
          <a href="https://github.com/sonumadhesiya" target="_blank" rel="noreferrer" className="btn btn-outline" id="github-profile-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"/>
            </svg>
            Visit GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}