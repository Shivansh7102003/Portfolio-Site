import React from 'react';
import styles from './styles.module.css';

export default function Theme03_Glassmorphism({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.container}>
      <div className={styles.bgOrbs}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
      </div>

      <nav className={styles.nav}>
        <div className={styles.navGlass}>
          <span className={styles.navLogo}>{meta.name}</span>
          <div className={styles.navLinks}>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#achievements">Achievements</a>
          </div>
        </div>
      </nav>

      <header className={styles.hero} id="hero">
        <div className={styles.heroGlass}>
          <h1 className={styles.heroName}>{meta.name}</h1>
          <h2 className={styles.heroTitle}>{meta.title}</h2>
          <p className={styles.heroTagline}>{meta.tagline}</p>
          <div className={styles.heroActions}>
            <a href={`mailto:${meta.email}`} className={styles.btnPrimary}>Contact Me</a>
            <a href={meta.links.github} target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>GitHub</a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.btnSecondary} download>Resume ↓</a>
            )}
          </div>
        </div>
      </header>

      <section className={styles.section} id="about">
        <h2 className={styles.sectionTitle}>About</h2>
        <div className={styles.aboutGrid}>
          <div className={styles.glassCard}>
            <h3>Short</h3>
            <p>{bio.short}</p>
          </div>
          <div className={styles.glassCard}>
            <h3>Medium</h3>
            <p>{bio.medium}</p>
          </div>
          <div className={styles.glassCardLarge}>
            <h3>Full Story</h3>
            <p>{bio.long}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="skills">
        <h2 className={styles.sectionTitle}>Skills</h2>
        <div className={styles.skillsGrid}>
          <div className={styles.glassCard}>
            <h3 className={styles.tierLabel}>Core</h3>
            <div className={styles.skillTags}>
              {skills.tier1.map((s, i) => (
                <span key={i} className={styles.skillTagTier1}>{s.name}</span>
              ))}
            </div>
          </div>
          <div className={styles.glassCard}>
            <h3 className={styles.tierLabel}>Proficient</h3>
            <div className={styles.skillTags}>
              {skills.tier2.map((s, i) => (
                <span key={i} className={styles.skillTagTier2}>{s.name}</span>
              ))}
            </div>
          </div>
          <div className={styles.glassCard}>
            <h3 className={styles.tierLabel}>Familiar</h3>
            <div className={styles.skillTags}>
              {skills.tier3.map((s, i) => (
                <span key={i} className={styles.skillTagTier3}>{s.name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="experience">
        <h2 className={styles.sectionTitle}>Experience</h2>
        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.glassCard}>
                <div className={styles.expHeader}>
                  <h3>{exp.role}</h3>
                  <span className={styles.expCompany}>{exp.company}</span>
                </div>
                <span className={styles.expDuration}>{exp.duration}</span>
                <ul className={styles.expHighlights}>
                  {exp.highlights.map((h, j) => <li key={j}>{h}</li>)}
                </ul>
                {exp.metrics.length > 0 && (
                  <div className={styles.expMetrics}>
                    {exp.metrics.map((m, j) => (
                      <span key={j} className={styles.metric}>{m}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="projects">
        <h2 className={styles.sectionTitle}>Projects</h2>
        <div className={styles.projectsGrid}>
          {projects.map((proj) => (
            <div key={proj.id} className={styles.glassCard}>
              <div className={styles.projectHeader}>
                <h3>{proj.name}</h3>
                <span className={styles.projectTier}>{proj.tier}</span>
              </div>
              <p>{proj.description}</p>
              <div className={styles.projectMeta}>
                <span className={styles.status}>{proj.status}</span>
                <div className={styles.techStack}>
                  {proj.techStack.map((t, i) => (
                    <span key={i} className={styles.tech}>{t}</span>
                  ))}
                </div>
              </div>
              {proj.githubUrl && (
                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                  View Source →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="achievements">
        <h2 className={styles.sectionTitle}>Achievements</h2>
        <div className={styles.achievementsGrid}>
          {achievements.map((ach, i) => (
            <div key={i} className={styles.glassCard}>
              <span className={styles.achIcon}>{ach.icon === 'trophy' ? '🏆' : '📄'}</span>
              <h3>{ach.title}</h3>
              <p>{ach.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerGlass}>
          <p>© {new Date().getFullYear()} {meta.name}</p>
          <div className={styles.footerLinks}>
            <a href={`mailto:${meta.email}`}>{meta.email}</a>
            <a href={meta.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" download>Resume</a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
