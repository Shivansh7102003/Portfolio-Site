import React from 'react';
import styles from './styles.module.css';

export default function Theme04_Brutalist({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.marquee}>
            <span className={styles.marqueeText}>
              {meta.name} — {meta.title} — {meta.name} — {meta.title} — {meta.name} — {meta.title} —
            </span>
          </div>
        </div>
      </header>

      <nav className={styles.nav}>
        <a href="#about" className={styles.navLink}>ABOUT</a>
        <a href="#skills" className={styles.navLink}>SKILLS</a>
        <a href="#experience" className={styles.navLink}>WORK</a>
        <a href="#projects" className={styles.navLink}>PROJECTS</a>
        <a href="#achievements" className={styles.navLink}>WINS</a>
      </nav>

      <section className={styles.hero} id="hero">
        <div className={styles.heroContent}>
          <h1 className={styles.heroName}>
            <span className={styles.heroNameLine}>{meta.name.split(' ')[0]}</span>
            <span className={styles.heroNameLineAlt}>{meta.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <div className={styles.heroMeta}>
            <p className={styles.heroTagline}>{meta.tagline}</p>
            <div className={styles.heroLinks}>
              <a href={`mailto:${meta.email}`} className={styles.heroCta}>EMAIL ME</a>
              <a href={meta.links.github} target="_blank" rel="noopener noreferrer" className={styles.heroLink}>GITHUB ↗</a>
              <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer" className={styles.heroLink}>LINKEDIN ↗</a>
              {meta.links.resume && (
                <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.heroCta} download>RESUME ↓</a>
              )}
            </div>
          </div>
        </div>
        <div className={styles.heroGlitch} aria-hidden="true">
          {meta.title}
        </div>
      </section>

      <section className={styles.section} id="about">
        <div className={styles.sectionLabel}>ABOUT //</div>
        <div className={styles.aboutBlock}>
          <div className={styles.aboutText}>
            <h2 className={styles.blockTitle}>WHO AM I?</h2>
            <p className={styles.aboutMedium}>{bio.medium}</p>
          </div>
          <div className={styles.aboutShort}>
            <span className={styles.numberLabel}>01</span>
            <p>{bio.short}</p>
          </div>
        </div>
        <div className={styles.aboutLong}>
          <p>{bio.long}</p>
        </div>
      </section>

      <section className={styles.section} id="skills">
        <div className={styles.sectionLabel}>SKILLS //</div>
        <div className={styles.skillsBlock}>
          <div className={styles.skillTier}>
            <h3 className={styles.tierTitle}>PRIMARY</h3>
            <div className={styles.skillList}>
              {skills.tier1.map((s, i) => (
                <span key={i} className={styles.skillItem}>{s.name}</span>
              ))}
            </div>
          </div>
          <div className={styles.skillTier}>
            <h3 className={styles.tierTitle}>SECONDARY</h3>
            <div className={styles.skillList}>
              {skills.tier2.map((s, i) => (
                <span key={i} className={styles.skillItemAlt}>{s.name}</span>
              ))}
            </div>
          </div>
          <div className={styles.skillTier}>
            <h3 className={styles.tierTitle}>EXPOSURE</h3>
            <div className={styles.skillList}>
              {skills.tier3.map((s, i) => (
                <span key={i} className={styles.skillItemMuted}>{s.name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="experience">
        <div className={styles.sectionLabel}>EXPERIENCE //</div>
        <div className={styles.expList}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.expItem}>
              <div className={styles.expIndex}>{String(i + 1).padStart(2, '0')}</div>
              <div className={styles.expContent}>
                <div className={styles.expTop}>
                  <h3 className={styles.expRole}>{exp.role}</h3>
                  <span className={styles.expDuration}>{exp.duration}</span>
                </div>
                <span className={styles.expCompany}>{exp.company}</span>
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
        <div className={styles.sectionLabel}>PROJECTS //</div>
        <div className={styles.projectsGrid}>
          {projects.map((proj, i) => (
            <div key={proj.id} className={`${styles.projectCard} ${i % 2 === 1 ? styles.projectCardOffset : ''}`}>
              <div className={styles.projectNumber}>{String(i + 1).padStart(2, '0')}</div>
              <h3 className={styles.projectName}>{proj.name}</h3>
              <p className={styles.projectDesc}>{proj.description}</p>
              <div className={styles.projectFooter}>
                <div className={styles.projectInfo}>
                  <span className={styles.projectStatus}>{proj.status}</span>
                  <span className={styles.projectTier}>{proj.tier}</span>
                </div>
                <div className={styles.projectTech}>
                  {proj.techStack.map((t, j) => (
                    <span key={j} className={styles.tech}>{t}</span>
                  ))}
                </div>
              </div>
              {proj.githubUrl && (
                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                  SOURCE →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="achievements">
        <div className={styles.sectionLabel}>ACHIEVEMENTS //</div>
        <div className={styles.achList}>
          {achievements.map((ach, i) => (
            <div key={i} className={styles.achItem}>
              <span className={styles.achIcon}>{ach.icon === 'trophy' ? '🏆' : '📄'}</span>
              <div className={styles.achContent}>
                <h3 className={styles.achTitle}>{ach.title}</h3>
                <p className={styles.achDetail}>{ach.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerName}>{meta.name}</div>
          <div className={styles.footerLinks}>
            <a href={`mailto:${meta.email}`}>{meta.email}</a>
            <a href={meta.links.github} target="_blank" rel="noopener noreferrer">GITHUB</a>
            <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN</a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" download>RESUME</a>
            )}
          </div>
          <div className={styles.footerCopy}>© {new Date().getFullYear()} ALL RIGHTS RESERVED</div>
        </div>
      </footer>
    </div>
  );
}
