import { useEffect, useRef } from 'react';
import './About.css';

const stats = [
  { value: '6+', label: 'Months Internship' },
  { value: '10+', label: 'Projects Built' },
  { value: '15+', label: 'Technologies' },
  { value: '100%', label: 'Passion' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right').forEach(el => {
              el.classList.add('visible');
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
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="bg-blob about-blob-1" />
      <div className="container">
        <h2 className="section-title fade-in-up">About Me</h2>
        <div className="section-divider fade-in-up delay-100" />

        <div className="about-grid">
          {/* Left: Image Card */}
          <div className="about-img-col fade-in-left delay-200">
            <div className="about-img-card glass-card">
              <div className="code-decoration">
                <div className="code-dot red"/><div className="code-dot yellow"/><div className="code-dot green"/>
              </div>
              <pre className="about-code">{`const sonu = {
  role: "Full Stack Developer",
  company: "AlphaIT (Intern)",
  location: "India 🇮🇳",
  education: "BCA Graduate",
  skills: [
    "MERN Stack",
    "DevOps", "Web3"
  ],
  goal: "Build impactful
    products at scale",
  available: true ✅
};`}</pre>
            </div>
            {/* Stats */}
            <div className="about-stats">
              {stats.map(s => (
                <div className="stat-card glass-card" key={s.label}>
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Bio */}
          <div className="about-bio fade-in-right delay-300">
            <span className="about-tag">Who I Am</span>
            <h3 className="about-heading">
              Crafting Digital Experiences with <span className="glow-text">Code & Creativity</span>
            </h3>

            <p className="about-para">
              Hi! I'm <strong>Sonu Madhesiya</strong>, a passionate BCA Graduate and Full Stack Developer from India.
              I specialize in building scalable, high-performance web applications using the <strong>MERN stack</strong> (MongoDB, Express.js, React, Node.js).
            </p>

            <p className="about-para">
              I've completed a <strong>6-month internship as a Full Stack Developer</strong> at{' '}
              <a href="https://alphait.us/" target="_blank" rel="noreferrer" className="about-link">
                AlphaIT 🔗
              </a>, where I worked on live production projects, collaborated with cross-functional teams, and shipped real-world features.
            </p>

            <p className="about-para">
              Beyond the MERN ecosystem, I have hands-on experience with <strong>DevOps tools</strong> including
              Docker, AWS, CI/CD pipelines, GitHub Actions, and Kubernetes — enabling me to not just build apps but also
              <em> deploy and scale them</em> reliably.
            </p>

            <p className="about-para">
              I'm also exploring <strong>Web3 technologies</strong>, including blockchain fundamentals, smart contracts,
              and decentralized applications — because I believe the next wave of the internet is being built today.
              Additionally, I'm familiar with <strong>Java</strong> and <strong>Python</strong>  for backend solutions.
            </p>

            <p className="about-para">
              My career goal is to become a <strong>Full Stack + DevOps Engineer</strong>, working on impactful products
              that reach millions of users. I'm always learning, always building, and always pushing myself further.
            </p>

            <div className="about-actions">
              <a href="https://alphait.us/" target="_blank" rel="noreferrer" className="btn btn-primary" id="alphait-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                AlphaIT Internship
              </a>
              <a href="#contact" className="btn btn-outline" id="about-contact-btn"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}