import { useEffect, useRef } from 'react';
import './Skills.css';

const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: '💻',
    color: 'cyan',
    skills: [
      { name: 'HTML5', level: 95, iconImg: 'https://cdn.simpleicons.org/html5' },
      { name: 'CSS3', level: 90, iconImg: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      { name: 'JavaScript', level: 88, iconImg: 'https://cdn.simpleicons.org/javascript' },
      { name: 'React', level: 85, iconImg: 'https://cdn.simpleicons.org/react' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: '⚙️',
    color: 'purple',
    skills: [
      { name: 'Node.js', level: 82, iconImg: 'https://cdn.simpleicons.org/nodedotjs' },
      { name: 'Express.js', level: 80, iconImg: 'https://cdn.simpleicons.org/express/white' },
      { name: 'Java', level: 65, iconImg: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
      { name: 'Python', level: 60, iconImg: 'https://cdn.simpleicons.org/python' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: '🗄️',
    color: 'blue',
    skills: [
      { name: 'MongoDB', level: 80, iconImg: 'https://cdn.simpleicons.org/mongodb' },
      { name: 'MySQL', level: 70, iconImg: 'https://cdn.simpleicons.org/mysql' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    icon: '🚀',
    color: 'pink',
    skills: [
      { name: 'Docker', level: 72, iconImg: 'https://cdn.simpleicons.org/docker' },
      { name: 'AWS', level: 65, iconImg: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', invert: true },
      { name: 'Git / GitHub', level: 88, iconImg: 'https://cdn.simpleicons.org/github/white' },
      { name: 'CI/CD', level: 68, iconImg: 'https://cdn.simpleicons.org/jenkins' },
      { name: 'GitHub Actions', level: 70, iconImg: 'https://cdn.simpleicons.org/githubactions' },
      { name: 'Kubernetes', level: 55, iconImg: 'https://cdn.simpleicons.org/kubernetes' },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-in-up').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
            // Animate progress bars
            entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
              setTimeout(() => {
                bar.style.width = bar.dataset.width;
              }, 400);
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
    <section id="skills" className="section skills-section" ref={sectionRef}>
      <div className="bg-blob skills-blob" />
      <div className="container">
        <h2 className="section-title fade-in-up">Skills & Technologies</h2>
        <div className="section-divider fade-in-up delay-100" />
        <p className="section-subtitle fade-in-up delay-200">
          A curated toolkit I use to build modern, scalable, and production-ready applications.
        </p>

        <div className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <div
              key={cat.id}
              className={`skill-category glass-card fade-in-up delay-${(ci + 2) * 100}`}
            >
              <div className={`skill-cat-header color-${cat.color}`}>
                <span className="cat-icon">{cat.icon}</span>
                <h3 className="cat-title">{cat.title}</h3>
              </div>

              <div className="skill-list">
                {cat.skills.map(skill => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-info">
                      <img
                        src={skill.iconImg}
                        alt={skill.name}
                        className="skill-icon-img"
                        style={skill.invert ? { filter: 'brightness(0) invert(1)' } : {}}
                      />
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className={`skill-bar-fill fill-${cat.color}`}
                        data-width={`${skill.level}%`}
                        style={{ width: '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Icons Row */}
        <div className="tech-icons-row fade-in-up delay-600">
          {['React', 'Node', 'MongoDB', 'Docker', 'AWS', 'Git', 'JavaScript', 'Python', 'Java', 'Kubernetes'].map(tech => (
            <div className="tech-pill" key={tech}>{tech}</div>
          ))}
        </div>
      </div>
    </section>
  );
}