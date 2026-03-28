import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

function useInView(options) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.unobserve(el); }
    }, { threshold: 0.15, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, className = '', delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`${styles.fadeIn} ${visible ? styles.visible : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Theme07_MinimalistZen({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      {/* Hero */}
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <FadeIn>
            <p className={styles.heroTagline}>{meta.tagline}</p>
          </FadeIn>
          <FadeIn delay={120}>
            <h1 className={styles.heroName}>{meta.name}</h1>
          </FadeIn>
          <FadeIn delay={240}>
            <p className={styles.heroTitle}>{meta.title}</p>
          </FadeIn>
          <FadeIn delay={360}>
            <nav className={styles.heroLinks}>
              <a href={`mailto:${meta.email}`}>Email</a>
              <a href={meta.links.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              {meta.links.resume && (
                <a href={meta.links.resume} target="_blank" rel="noreferrer" download>Resume ↓</a>
              )}
            </nav>
          </FadeIn>
        </div>
        <div className={styles.inkDrop} />
      </header>

      {/* About */}
      <section className={styles.section}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.sectionLabel}>About</span>
          </FadeIn>
          <FadeIn delay={100}>
            <p className={styles.bioLong}>{bio.long}</p>
          </FadeIn>
        </div>
      </section>

      {/* Skills */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.sectionLabel}>Skills</span>
          </FadeIn>
          <div className={styles.skillsGrid}>
            <FadeIn delay={0}>
              <div className={styles.skillTier}>
                <h3 className={styles.tierTitle}>Primary</h3>
                <ul className={styles.skillList}>
                  {skills.tier1.map((s, i) => <li key={i}>{s.name}</li>)}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={120}>
              <div className={styles.skillTier}>
                <h3 className={styles.tierTitle}>Secondary</h3>
                <ul className={styles.skillList}>
                  {skills.tier2.map((s, i) => <li key={i}>{s.name}</li>)}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={240}>
              <div className={styles.skillTier}>
                <h3 className={styles.tierTitle}>Exploring</h3>
                <ul className={styles.skillList}>
                  {skills.tier3.map((s, i) => <li key={i}>{s.name}</li>)}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className={styles.section}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.sectionLabel}>Experience</span>
          </FadeIn>
          <div className={styles.expList}>
            {experience.map((exp, idx) => (
              <FadeIn key={idx} delay={idx * 100}>
                <article className={styles.expCard}>
                  <div className={styles.expHeader}>
                    <h3>{exp.role}</h3>
                    <span className={styles.expDuration}>{exp.duration}</span>
                  </div>
                  <p className={styles.expCompany}>{exp.company}</p>
                  {exp.highlights.length > 0 && (
                    <ul className={styles.expHighlights}>
                      {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  )}
                  {exp.metrics.length > 0 && (
                    <div className={styles.expMetrics}>
                      {exp.metrics.map((m, i) => <span key={i} className={styles.metric}>{m}</span>)}
                    </div>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.sectionLabel}>Projects</span>
          </FadeIn>
          <div className={styles.projectsGrid}>
            {projects.map((proj, idx) => (
              <FadeIn key={proj.id} delay={idx * 100}>
                <article className={styles.projectCard}>
                  <div className={styles.projectMeta}>
                    <span className={styles.projectTier}>{proj.tier}</span>
                    <span className={styles.projectStatus}>{proj.status}</span>
                  </div>
                  <h3>{proj.name}</h3>
                  <p>{proj.description}</p>
                  <div className={styles.projectTech}>
                    {proj.techStack.map((t, i) => <span key={i}>{t}</span>)}
                  </div>
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noreferrer" className={styles.projectLink}>
                      View Source
                    </a>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className={styles.section}>
        <div className={styles.container}>
          <FadeIn>
            <span className={styles.sectionLabel}>Achievements</span>
          </FadeIn>
          <div className={styles.achieveGrid}>
            {achievements.map((a, idx) => (
              <FadeIn key={idx} delay={idx * 100}>
                <div className={styles.achieveCard}>
                  <span className={styles.achieveIcon}>{a.icon === 'trophy' ? '🏆' : '📄'}</span>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>{meta.name}</p>
          <a href={`mailto:${meta.email}`}>{meta.email}</a>
          {meta.links.resume && (
            <a href={meta.links.resume} target="_blank" rel="noreferrer" download>Download Resume</a>
          )}
        </div>
      </footer>
    </div>
  );
}
