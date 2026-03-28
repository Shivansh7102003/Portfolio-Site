import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

function StarField() {
  const stars = useRef(
    Array.from({ length: 200 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }))
  ).current;

  return (
    <div className={styles.starField}>
      {stars.map((s) => (
        <div
          key={s.id}
          className={styles.star}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function Nebula({ className }) {
  return <div className={`${styles.nebula} ${className || ''}`} />;
}

function FloatingCard({ children, delay = 0 }) {
  return (
    <div
      className={styles.floatingCard}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

function SkillBar({ name, level, delay }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.skillBar}>
      <div className={styles.skillInfo}>
        <span className={styles.skillName}>{name}</span>
        <span className={styles.skillLevel}>{level}%</span>
      </div>
      <div className={styles.skillTrack}>
        <div
          className={styles.skillFill}
          style={{
            width: visible ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

function Counter({ end, label, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const step = Math.ceil(end / 60);
          const timer = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(timer); }
            else setCount(start);
          }, 25);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className={styles.counter}>
      <span className={styles.counterValue}>{count}{suffix}</span>
      <span className={styles.counterLabel}>{label}</span>
    </div>
  );
}

export default function Theme11_SpaceExplorer({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add(styles.visible);
        });
      },
      { threshold: 0.1 }
    );
    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const ref = (id) => (el) => { sectionRefs.current[id] = el; };

  return (
    <div className={styles.universe}>
      <StarField />
      <Nebula className={styles.nebulaTop} />
      <Nebula className={styles.nebulaBottom} />

      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navLogo}>
          <span className={styles.navIcon}>&#9790;</span>
          <span>{meta?.name || 'Explorer'}</span>
        </div>
        <div className={styles.navLinks}>
          {['About', 'Skills', 'Experience', 'Projects', 'Achievements'].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} className={styles.navLink}>{s}</a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>Mission Commander</div>
          <h1 className={styles.heroName}>{meta?.name || 'Space Explorer'}</h1>
          <p className={styles.heroTitle}>{meta?.title || 'Developer'}</p>
          <p className={styles.heroTagline}>{meta?.tagline || 'Exploring the digital cosmos'}</p>
          <div className={styles.heroOrbit}>
            <div className={styles.orbitRing} />
            <div className={styles.orbitDot} style={{ '--orbit-delay': '0s' }} />
            <div className={styles.orbitDot} style={{ '--orbit-delay': '-3s' }} />
            <div className={styles.orbitDot} style={{ '--orbit-delay': '-6s' }} />
          </div>
          <div className={styles.heroCTA}>
            <a href="#projects" className={styles.ctaPrimary}>Explore Missions</a>
            <a href={`mailto:${meta?.email}`} className={styles.ctaSecondary}>Transmit Signal</a>
            {meta?.links?.resume && (
              <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.ctaSecondary} download>Resume ↓</a>
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={styles.section} ref={ref('about')}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>01</span>
          <h2 className={styles.sectionTitle}>Mission Brief</h2>
          <div className={styles.sectionLine} />
        </div>
        <div className={styles.aboutGrid}>
          <FloatingCard delay={0}>
            <div className={styles.aboutCard}>
              <div className={styles.aboutIcon}>&#128640;</div>
              <p className={styles.aboutText}>{bio?.medium || bio?.short || 'Bio content'}</p>
            </div>
          </FloatingCard>
          <FloatingCard delay={0.3}>
            <div className={styles.aboutCard}>
              <div className={styles.aboutIcon}>&#127756;</div>
              <h3>Coordinates</h3>
              <p>{meta?.email}</p>
              <div className={styles.aboutLinks}>
                {meta?.links?.github && (
                  <a href={meta.links.github} target="_blank" rel="noreferrer" className={styles.aboutLink}>
                    GitHub
                  </a>
                )}
                {meta?.links?.linkedin && (
                  <a href={meta.links.linkedin} target="_blank" rel="noreferrer" className={styles.aboutLink}>
                    LinkedIn
                  </a>
                )}
                {meta?.links?.resume && (
                  <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.aboutLink} download>
                    Resume
                  </a>
                )}
              </div>
            </div>
          </FloatingCard>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className={styles.section} ref={ref('skills')}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>02</span>
          <h2 className={styles.sectionTitle}>Systems &amp; Tech</h2>
          <div className={styles.sectionLine} />
        </div>
        <div className={styles.skillsGrid}>
          <div className={styles.skillTier}>
            <h3 className={styles.tierTitle}>&#11088; Primary Systems</h3>
            {(skills?.tier1 || []).map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={95 - i * 3} delay={i * 100} />
            ))}
          </div>
          <div className={styles.skillTier}>
            <h3 className={styles.tierTitle}>&#9733; Secondary Systems</h3>
            {(skills?.tier2 || []).map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={80 - i * 3} delay={i * 100} />
            ))}
          </div>
          <div className={styles.skillTier}>
            <h3 className={styles.tierTitle}>&#9734; Auxiliary Systems</h3>
            {(skills?.tier3 || []).map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={65 - i * 3} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className={styles.section} ref={ref('experience')}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>03</span>
          <h2 className={styles.sectionTitle}>Flight Log</h2>
          <div className={styles.sectionLine} />
        </div>
        <div className={styles.timeline}>
          {(experience || []).map((exp, i) => (
            <div key={i} className={`${styles.timelineItem} ${i % 2 === 0 ? styles.timelineLeft : styles.timelineRight}`}>
              <div className={styles.timelineDot} />
              <FloatingCard delay={i * 0.2}>
                <div className={styles.expCard}>
                  <div className={styles.expHeader}>
                    <h3 className={styles.expRole}>{exp.role}</h3>
                    <span className={styles.expDuration}>{exp.duration}</span>
                  </div>
                  <p className={styles.expCompany}>{exp.company}</p>
                  <ul className={styles.expHighlights}>
                    {(exp.highlights || []).map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                  {exp.metrics && (
                    <div className={styles.expMetrics}>
                      {exp.metrics.map((m, j) => (
                        <Counter key={j} end={parseInt(m) || 0} label={m.replace(/[0-9]/g, '').trim() || 'metric'} suffix="" />
                      ))}
                    </div>
                  )}
                </div>
              </FloatingCard>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className={styles.section} ref={ref('projects')}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>04</span>
          <h2 className={styles.sectionTitle}>Missions</h2>
          <div className={styles.sectionLine} />
        </div>
        <div className={styles.projectsGrid}>
          {(projects || []).map((proj, i) => (
            <FloatingCard key={proj.id || i} delay={i * 0.15}>
              <div className={styles.projectCard}>
                <div className={styles.projectStatus} data-status={proj.status}>
                  {proj.status}
                </div>
                <h3 className={styles.projectName}>{proj.name}</h3>
                <p className={styles.projectDesc}>{proj.description}</p>
                <div className={styles.projectTech}>
                  {(proj.techStack || []).map((t) => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                </div>
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className={styles.projectLink}>
                    View Coordinates &#8594;
                  </a>
                )}
              </div>
            </FloatingCard>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className={styles.section} ref={ref('achievements')}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>05</span>
          <h2 className={styles.sectionTitle}>Commendations</h2>
          <div className={styles.sectionLine} />
        </div>
        <div className={styles.achievementsGrid}>
          {(achievements || []).map((ach, i) => (
            <FloatingCard key={i} delay={i * 0.15}>
              <div className={styles.achievementCard}>
                <span className={styles.achievementIcon}>{ach.icon || '🎖'}</span>
                <h3 className={styles.achievementTitle}>{ach.title}</h3>
                <p className={styles.achievementDetail}>{ach.detail}</p>
              </div>
            </FloatingCard>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLogo}>&#9790; {meta?.name}</div>
          <p className={styles.footerText}>Transmitting from the digital cosmos</p>
          <div className={styles.footerLinks}>
            {meta?.links?.github && <a href={meta.links.github} target="_blank" rel="noreferrer">GitHub</a>}
            {meta?.links?.linkedin && <a href={meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {meta?.email && <a href={`mailto:${meta.email}`}>Email</a>}
            {meta?.links?.resume && <a href={meta.links.resume} target="_blank" rel="noreferrer" download>Resume</a>}
          </div>
          <p className={styles.footerCopy}>&copy; {new Date().getFullYear()} {meta?.name}. All systems nominal.</p>
        </div>
      </footer>
    </div>
  );
}
