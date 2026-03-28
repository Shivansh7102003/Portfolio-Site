import styles from './styles.module.css';

export default function Theme16_CircuitBoard({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      <div className={styles.circuitBg} />
      
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.componentBox}>
            <span className={styles.componentLabel}>CPU</span>
            <div className={styles.cpuPins} />
          </div>
          <h1 className={styles.name}>{meta.name}</h1>
          <p className={styles.title}>{meta.title}</p>
          <div className={styles.traceLine} />
          <p className={styles.tagline}>{meta.tagline}</p>
          <div className={styles.linkTraces}>
            <a href={meta.links.github} className={styles.linkBtn}>[DAO] GitHub</a>
            <a href={meta.links.linkedin} className={styles.linkBtn}>[DAO] LinkedIn</a>
            <a href={`mailto:${meta.email}`} className={styles.linkBtn}>[DAO] Email</a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} download>[DAO] Resume</a>
            )}
          </div>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.icHeader}>
          <span className={styles.icPin}>1</span>
          <h2 className={styles.sectionTitle}>MODULE: ABOUT</h2>
          <span className={styles.icPin}>8</span>
        </div>
        <div className={styles.chipBody}>
          <p className={styles.bio}>{bio.long || bio.medium}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.icHeader}>
          <span className={styles.icPin}>1</span>
          <h2 className={styles.sectionTitle}>MODULE: SKILLS</h2>
          <span className={styles.icPin}>8</span>
        </div>
        <div className={styles.skillChips}>
          <div className={styles.chipCard}>
            <div className={styles.chipHeader}>
              <span className={styles.chipDot} />
              <span>CORE_SKILLS</span>
            </div>
            <div className={styles.chipContent}>
              {skills.tier1.map(s => (
                <span key={s.name} className={styles.skillTag}>{s.name}</span>
              ))}
            </div>
          </div>
          <div className={styles.chipCard}>
            <div className={styles.chipHeader}>
              <span className={styles.chipDot} />
              <span>FRAMEWORKS</span>
            </div>
            <div className={styles.chipContent}>
              {skills.tier2.map(s => (
                <span key={s.name} className={styles.skillTag}>{s.name}</span>
              ))}
            </div>
          </div>
          <div className={styles.chipCard}>
            <div className={styles.chipHeader}>
              <span className={styles.chipDot} />
              <span>TOOLS</span>
            </div>
            <div className={styles.chipContent}>
              {skills.tier3.map(s => (
                <span key={s.name} className={styles.skillTag}>{s.name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.icHeader}>
          <span className={styles.icPin}>1</span>
          <h2 className={styles.sectionTitle}>MODULE: EXPERIENCE</h2>
          <span className={styles.icPin}>8</span>
        </div>
        <div className={styles.expRows}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.expRow}>
              <div className={styles.expTrace} />
              <div className={styles.expNode}>
                <span className={styles.nodeIndicator}>●</span>
              </div>
              <div className={styles.expData}>
                <p className={styles.expRole}>{exp.role}</p>
                <p className={styles.expCompany}>{exp.company}</p>
                <p className={styles.expDuration}>{exp.duration}</p>
                <div className={styles.metricsRow}>
                  {exp.metrics.slice(0, 2).map((m, j) => (
                    <span key={j} className={styles.metric}>{m}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.icHeader}>
          <span className={styles.icPin}>1</span>
          <h2 className={styles.sectionTitle}>MODULE: PROJECTS</h2>
          <span className={styles.icPin}>8</span>
        </div>
        <div className={styles.projectGrid}>
          {projects.filter(p => p.tier === 'flagship').map(p => (
            <div key={p.id} className={styles.projectBoard}>
              <div className={styles.boardHeader}>
                <span className={styles.boardStatus} data-status={p.status} />
                <span className={styles.boardTitle}>{p.name}</span>
              </div>
              <p className={styles.boardDesc}>{p.description}</p>
              <div className={styles.boardTech}>
                {p.techStack.slice(0, 4).map(t => (
                  <span key={t} className={styles.techChip}>{t}</span>
                ))}
              </div>
              {p.githubUrl && (
                <a href={p.githubUrl} className={styles.boardLink}>ACCESS_REPO →</a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.icHeader}>
          <span className={styles.icPin}>1</span>
          <h2 className={styles.sectionTitle}>MODULE: ACHIEVEMENTS</h2>
          <span className={styles.icPin}>8</span>
        </div>
        <div className={styles.achievementGrid}>
          {achievements.map((a, i) => (
            <div key={i} className={styles.achievementUnit}>
              <div className={styles.unitHeader}>
                <span className={styles.unitLed} />
                <span>UNIT_{i + 1}</span>
              </div>
              <p className={styles.unitTitle}>{a.title}</p>
              <p className={styles.unitDetail}>{a.detail}</p>
              <div className={styles.unitIcon}>
                {a.icon === 'trophy' ? '🏆' : a.icon === 'star' ? '⭐' : '🎖️'}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerTrace} />
        <p className={styles.footerText}>SYSTEM: {meta.name.toUpperCase()} // ONLINE</p>
        <p className={styles.copyright}>© 2024 Circuit Portfolio // v1.0</p>
      </footer>
    </div>
  );
}