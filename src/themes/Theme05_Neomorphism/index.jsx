import React from 'react';
import styles from './styles.module.css';

export default function Theme05_Neomorphism({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.navLogo}>
            <span className={styles.logoIcon}>◆</span>
            <span>{meta.name}</span>
          </div>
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
        <div className={styles.heroCard}>
          <div className={styles.heroAvatar}>
            <div className={styles.avatarCircle}>
              {meta.name.charAt(0)}
            </div>
          </div>
          <h1 className={styles.heroName}>{meta.name}</h1>
          <h2 className={styles.heroTitle}>{meta.title}</h2>
          <p className={styles.heroTagline}>{meta.tagline}</p>
          <div className={styles.heroActions}>
            <a href={`mailto:${meta.email}`} className={styles.btnRaised}>Get in Touch</a>
            <a href={meta.links.github} target="_blank" rel="noopener noreferrer" className={styles.btnInset}>GitHub</a>
            <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer" className={styles.btnInset}>LinkedIn</a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.btnInset} download>Resume ↓</a>
            )}
          </div>
        </div>
      </header>

      <section className={styles.section} id="about">
        <h2 className={styles.sectionTitle}>About Me</h2>
        <div className={styles.aboutGrid}>
          <div className={styles.cardInset}>
            <h3 className={styles.cardLabel}>Brief</h3>
            <p>{bio.short}</p>
          </div>
          <div className={styles.cardRaised}>
            <h3 className={styles.cardLabel}>Overview</h3>
            <p>{bio.medium}</p>
          </div>
          <div className={styles.cardRaisedFull}>
            <h3 className={styles.cardLabel}>Full Bio</h3>
            <p>{bio.long}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="skills">
        <h2 className={styles.sectionTitle}>Skills</h2>
        <div className={styles.skillsContainer}>
          <div className={styles.skillGroup}>
            <div className={styles.skillHeader}>
              <div className={styles.skillDot} style={{ background: '#6C63FF' }} />
              <h3>Core Expertise</h3>
            </div>
            <div className={styles.skillList}>
              {skills.tier1.map((s, i) => (
                <div key={i} className={styles.skillChip}>{s.name}</div>
              ))}
            </div>
          </div>
          <div className={styles.skillGroup}>
            <div className={styles.skillHeader}>
              <div className={styles.skillDot} style={{ background: '#FF6584' }} />
              <h3>Proficient</h3>
            </div>
            <div className={styles.skillList}>
              {skills.tier2.map((s, i) => (
                <div key={i} className={styles.skillChipAlt}>{s.name}</div>
              ))}
            </div>
          </div>
          <div className={styles.skillGroup}>
            <div className={styles.skillHeader}>
              <div className={styles.skillDot} style={{ background: '#43D9AD' }} />
              <h3>Familiar</h3>
            </div>
            <div className={styles.skillList}>
              {skills.tier3.map((s, i) => (
                <div key={i} className={styles.skillChipMuted}>{s.name}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="experience">
        <h2 className={styles.sectionTitle}>Experience</h2>
        <div className={styles.expContainer}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.expCard}>
              <div className={styles.expLeft}>
                <div className={styles.expAvatar}>{exp.company.charAt(0)}</div>
                <span className={styles.expDuration}>{exp.duration}</span>
              </div>
              <div className={styles.expRight}>
                <h3 className={styles.expRole}>{exp.role}</h3>
                <span className={styles.expCompany}>{exp.company}</span>
                <ul className={styles.expHighlights}>
                  {exp.highlights.map((h, j) => <li key={j}>{h}</li>)}
                </ul>
                {exp.metrics.length > 0 && (
                  <div className={styles.expMetrics}>
                    {exp.metrics.map((m, j) => (
                      <div key={j} className={styles.metricCard}>{m}</div>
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
            <div key={proj.id} className={styles.projectCard}>
              <div className={styles.projectTop}>
                <h3>{proj.name}</h3>
                <span className={styles.projectStatus}>{proj.status}</span>
              </div>
              <p className={styles.projectDesc}>{proj.description}</p>
              <div className={styles.projectTechStack}>
                {proj.techStack.map((t, i) => (
                  <span key={i} className={styles.tech}>{t}</span>
                ))}
              </div>
              <div className={styles.projectFooter}>
                <span className={styles.projectTier}>{proj.tier}</span>
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.projectBtn}>
                    View Source
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="achievements">
        <h2 className={styles.sectionTitle}>Achievements</h2>
        <div className={styles.achGrid}>
          {achievements.map((ach, i) => (
            <div key={i} className={styles.achCard}>
              <div className={styles.achIconWrap}>
                <span className={styles.achIcon}>{ach.icon === 'trophy' ? '🏆' : '📄'}</span>
              </div>
              <h3>{ach.title}</h3>
              <p>{ach.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerCard}>
          <div className={styles.footerTop}>
            <span className={styles.footerName}>{meta.name}</span>
            <span className={styles.footerTitle}>{meta.title}</span>
          </div>
          <div className={styles.footerLinks}>
            <a href={`mailto:${meta.email}`} className={styles.footerLink}>{meta.email}</a>
            <a href={meta.links.github} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>GitHub</a>
            <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>LinkedIn</a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.footerLink} download>Resume</a>
            )}
          </div>
          <p className={styles.footerCopy}>© {new Date().getFullYear()} {meta.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
