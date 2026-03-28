import React from 'react';
import styles from './styles.module.css';

export default function Theme06_Cyberpunk({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.container}>
      <div className={styles.scanlines} />
      <div className={styles.gridBg} />

      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.navLogo}>
            <span className={styles.logoGlitch} data-text={meta.name}>{meta.name}</span>
          </div>
          <div className={styles.navLinks}>
            <a href="#about">ABOUT</a>
            <a href="#skills">SKILLS</a>
            <a href="#experience">EXP</a>
            <a href="#projects">PROJECTS</a>
            <a href="#achievements">WINS</a>
          </div>
          <a href={`mailto:${meta.email}`} className={styles.navCta}>CONTACT</a>
        </div>
      </nav>

      <header className={styles.hero} id="hero">
        <div className={styles.heroPanel}>
          <div className={styles.heroLeft}>
            <div className={styles.heroLabel}>SYSTEM.USER</div>
            <h1 className={styles.heroName}>{meta.name}</h1>
            <h2 className={styles.heroTitle}>{meta.title}</h2>
            <p className={styles.heroTagline}>{meta.tagline}</p>
            <div className={styles.heroLinks}>
              <a href={meta.links.github} target="_blank" rel="noopener noreferrer" className={styles.neonBtn}>
                <span>GITHUB</span>
              </a>
              <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer" className={styles.neonBtnAlt}>
                <span>LINKEDIN</span>
              </a>
              {meta.links.resume && (
                <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.neonBtn} download>
                  <span>RESUME ↓</span>
                </a>
              )}
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.heroTerminal}>
              <div className={styles.terminalHeader}>
                <span className={styles.terminalDot} style={{ background: '#FF2A6D' }} />
                <span className={styles.terminalDot} style={{ background: '#FFD700' }} />
                <span className={styles.terminalDot} style={{ background: '#05D9E8' }} />
              </div>
              <div className={styles.terminalBody}>
                <p><span className={styles.termCmd}>$ whoami</span></p>
                <p className={styles.termOut}>{meta.name}</p>
                <p><span className={styles.termCmd}>$ cat role.txt</span></p>
                <p className={styles.termOut}>{meta.title}</p>
                <p><span className={styles.termCmd}>$ echo $TAGLINE</span></p>
                <p className={styles.termOut}>{meta.tagline}</p>
                <p><span className={styles.termPrompt}>█</span></p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.section} id="about">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIndex}>01</span>
          <h2 className={styles.sectionTitle}>ABOUT<span className={styles.titleAccent}>//</span></h2>
        </div>
        <div className={styles.aboutGrid}>
          <div className={styles.panel}>
            <div className={styles.panelLabel}>SHORT.bio</div>
            <p>{bio.short}</p>
          </div>
          <div className={styles.panelAlt}>
            <div className={styles.panelLabel}>MEDIUM.bio</div>
            <p>{bio.medium}</p>
          </div>
          <div className={styles.panelFull}>
            <div className={styles.panelLabel}>LONG.bio</div>
            <p>{bio.long}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="skills">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIndex}>02</span>
          <h2 className={styles.sectionTitle}>SKILLS<span className={styles.titleAccent}>//</span></h2>
        </div>
        <div className={styles.skillsGrid}>
          <div className={styles.skillPanel}>
            <div className={styles.skillPanelHeader}>
              <div className={styles.skillBar} style={{ background: '#FF2A6D' }} />
              <h3>TIER_01 // CORE</h3>
            </div>
            <div className={styles.skillList}>
              {skills.tier1.map((s, i) => (
                <div key={i} className={styles.skillItem}>
                  <span className={styles.skillBullet} style={{ background: '#FF2A6D' }} />
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.skillPanel}>
            <div className={styles.skillPanelHeader}>
              <div className={styles.skillBar} style={{ background: '#05D9E8' }} />
              <h3>TIER_02 // PROFICIENT</h3>
            </div>
            <div className={styles.skillList}>
              {skills.tier2.map((s, i) => (
                <div key={i} className={styles.skillItem}>
                  <span className={styles.skillBullet} style={{ background: '#05D9E8' }} />
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.skillPanel}>
            <div className={styles.skillPanelHeader}>
              <div className={styles.skillBar} style={{ background: '#D1F7FF' }} />
              <h3>TIER_03 // FAMILIAR</h3>
            </div>
            <div className={styles.skillList}>
              {skills.tier3.map((s, i) => (
                <div key={i} className={styles.skillItem}>
                  <span className={styles.skillBullet} style={{ background: '#D1F7FF' }} />
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="experience">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIndex}>03</span>
          <h2 className={styles.sectionTitle}>EXPERIENCE<span className={styles.titleAccent}>//</span></h2>
        </div>
        <div className={styles.expGrid}>
          {experience.map((exp, i) => (
            <div key={i} className={`${styles.expCard} ${i % 2 === 1 ? styles.expCardAlt : ''}`}>
              <div className={styles.expTop}>
                <span className={styles.expIndex}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className={styles.expRole}>{exp.role}</h3>
                  <span className={styles.expCompany}>{exp.company}</span>
                </div>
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
          ))}
        </div>
      </section>

      <section className={styles.section} id="projects">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIndex}>04</span>
          <h2 className={styles.sectionTitle}>PROJECTS<span className={styles.titleAccent}>//</span></h2>
        </div>
        <div className={styles.projectsGrid}>
          {projects.map((proj, i) => (
            <div key={proj.id} className={`${styles.projectCard} ${i % 3 === 1 ? styles.projectCardShift : ''}`}>
              <div className={styles.projectHeader}>
                <span className={styles.projectNum}>#{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.projectStatus}>{proj.status}</span>
              </div>
              <h3 className={styles.projectName}>{proj.name}</h3>
              <p className={styles.projectDesc}>{proj.description}</p>
              <div className={styles.projectTech}>
                {proj.techStack.map((t, j) => (
                  <span key={j} className={styles.tech}>{t}</span>
                ))}
              </div>
              <div className={styles.projectFooter}>
                <span className={styles.projectTier}>{proj.tier}</span>
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                    VIEW SOURCE →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="achievements">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIndex}>05</span>
          <h2 className={styles.sectionTitle}>ACHIEVEMENTS<span className={styles.titleAccent}>//</span></h2>
        </div>
        <div className={styles.achGrid}>
          {achievements.map((ach, i) => (
            <div key={i} className={styles.achCard}>
              <div className={styles.achIcon}>{ach.icon === 'trophy' ? '🏆' : '📄'}</div>
              <h3>{ach.title}</h3>
              <p>{ach.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerLogo}>{meta.name}</div>
          <div className={styles.footerLinks}>
            <a href={`mailto:${meta.email}`}>{meta.email}</a>
            <a href={meta.links.github} target="_blank" rel="noopener noreferrer">GITHUB</a>
            <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN</a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" download>RESUME</a>
            )}
          </div>
          <div className={styles.footerCopy}>© {new Date().getFullYear()} {meta.name} // ALL RIGHTS RESERVED</div>
        </div>
      </footer>
    </div>
  );
}
