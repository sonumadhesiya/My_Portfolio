import { useEffect, useRef, useState } from 'react';
import profileImg from '../assets/profile.png';
import './Hero.css';

const TYPING_STRINGS = [
  'MERN Stack Developer',
  'DevOps Enthusiast',
  'Web3 Learner',
  'Full Stack Engineer',
];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef(null);

  /* ── Typing Animation ── */
  useEffect(() => {
    const current = TYPING_STRINGS[stringIndex];
    const speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, charIndex + 1));
        setCharIndex(c => c + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(current.slice(0, charIndex - 1));
        setCharIndex(c => c - 1);
        if (charIndex === 0) {
          setIsDeleting(false);
          setStringIndex(s => (s + 1) % TYPING_STRINGS.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, stringIndex]);

  /* ── Particle Canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.6 + 0.2,
    }));

    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.opacity})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > W) p.dx *= -1;
        if (p.y < 0 || p.y > H) p.dy *= -1;
      });
      animId = requestAnimationFrame(draw);
    }

    draw();

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />

      {/* Background Blobs */}
      <div className="bg-blob hero-blob-1" />
      <div className="bg-blob hero-blob-2" />
      <div className="bg-blob hero-blob-3" />

      <div className="container hero-container">
        {/* Left: Text */}
        <div className="hero-text fade-in-left visible">
          <p className="hero-greeting">
            <span className="greeting-wave">👋</span> Hello, I'm
          </p>
          <h1 className="hero-name">
            Sonu<br />
            <span className="name-highlight">Madhesiya</span>
          </h1>

          <div className="hero-typing-wrapper">
            <span className="hero-typing">{displayText}</span>
            <span className="cursor-blink">|</span>
          </div>

          <p className="hero-desc">
            Passionate Full Stack Developer building scalable, impactful web applications.
            From pixel-perfect UIs to robust backends and cloud deployments — I love turning ideas into reality.
          </p>

          <div className="hero-actions">
            <a
              href="/resume.pdf"
              className="btn btn-primary"
              id="download-resume-btn"
              download
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="7,10 12,15 17,10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </a>
            <a
              href="#projects"
              className="btn btn-outline"
              id="view-projects-btn"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="2" y="3" width="20" height="14" rx="2"/>
                <path d="M8 21h8M12 17v4"/>
              </svg>
              View Projects
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/sonumadhesiya" target="_blank" rel="noreferrer" id="hero-github" aria-label="GitHub" className="social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/sonu-madhesiya-898755314/" target="_blank" rel="noreferrer" id="hero-linkedin" aria-label="LinkedIn" className="social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://x.com/Madheshiya209" target="_blank" rel="noreferrer" id="hero-twitter" aria-label="Twitter / X" className="social-icon">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>

        {/* Right: Profile Image */}
        <div className="hero-image-wrap fade-in-right visible">
          <div className="profile-ring-outer">
            <div className="profile-ring-inner">
              <img src={profileImg} alt="Sonu Madhesiya" className="profile-img" />
            </div>
            <div className="profile-ring-glow" />
            {/* Orbit dots */}
            <div className="orbit-dot orbit-1" />
            <div className="orbit-dot orbit-2" />
            <div className="orbit-dot orbit-3" />
          </div>

          {/* Floating badges */}
          <div className="float-badge badge-top">
            <span>🚀</span> Full Stack Dev
          </div>
          <div className="float-badge badge-bottom">
            <span>⚡</span> Open to Work
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <p>Scroll Down</p>
      </div>
    </section>
  );
}