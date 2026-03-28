import styles from './styles.module.css';

export default function Theme17_GradientMesh({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      <div className={styles.gradientMesh}>
        <div className={styles.gradientOrb1} />
        <div className={styles.gradientOrb2} />
        <div class={styles.gradientOrb3} />
        <div className={styles.gradientOrb4} />
      </div>

      <header className={styles.hero}>
        <div className={styles.heroCard}>
          <h1 className={styles.name}>{meta.name}</h1>
          <p className={styles.title}>{meta.title}</p>
          <p className={styles.tagline}>{meta.tagline}</p>
          <div className={styles.heroLinks}>
            <a href={meta.links.github} className={styles.linkBtn}>
              <span>GH</span> GitHub
            </a>
            <a href={meta.links.linkedin} className={styles.linkBtn}>
              <span>IN</span> LinkedIn
            </a>
            <a href={`mailto:${meta.email}`} className={styles.linkBtn}>
              <span>@</span> Email
            </a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} download>
                <span>↓</span> Resume
              </a>
            )}
          </div>
        </div>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>About Me</h2>
        <div className={styles.bentoBox}>
          <div className={styles.bentoCardLarge}>
            <p className={styles.bio}>{bio.long || bio.medium}</p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Skills</h2>
        <div className={styles.bentoGrid}>
          <div className={styles.bentoCard}>
            <h3 className={styles.cardLabel}>Core</h3>
            <div className={styles.skillChips}>
              {skills.tier1.map(s => (
                <span key={s.name} className={styles.skillPill}>{s.name}</span>
              ))}
            </div>
          </div>
          <div className={styles.bentoCard}>
            <h3 className={styles.cardLabel}>Frameworks</h3>
            <div className={styles.skillChips}>
              {skills.tier2.map(s => (
                <span key={s.name} className={styles.skillPill}>{s.name}</span>
              ))}
            </div>
          </div>
          <div className={styles.bentoCard}>
            <h3 className={styles.cardLabel}>Tools</h3>
            <div className={styles.skillChips}>
              {skills.tier3.map(s => (
                <span key={s.name} className={styles.skillPill}>{s.name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        <div className={styles.expTimeline}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.expCard}>
              <div className={styles.expHeader}>
                <span className={styles.expDot} />
                <p className={styles.expRole}>{exp.role}</p>
              </div>
              <p className={styles.expCompany}>{exp.company}</p>
              <p className={styles.expDuration}>{exp.duration}</p>
              <div className={styles.expMetrics}>
                {exp.metrics.slice(0, 2).map((m, j) => (
                  <span key={j} className={styles.metricBadge}>{m}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Projects</h2>
        <div className={styles.projectGrid}>
          {projects.filter(p => p.tier === 'flagship').map(p => (
            <div key={p.id} className={styles.projectCard}>
              <div className={styles.projectHeader}>
                <span className={`${styles.statusBadge} ${styles[p.status]}`}>
                  {p.status}
                </span>
                <h3 className={styles.projectName}>{p.name}</h3>
              </div>
              <p className={styles.projectDesc}>{p.description}</p>
              <div className={styles.projectTechStack}>
                {p.techStack.slice(0, 4).map(t => (
                  <span key={t} className={styles.techTag}>{t}</span>
                ))}
              </div>
              {p.githubUrl && (
                <a href={p.githubUrl} className={styles.projectLink}>
                  View Project →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Achievements</h2>
        <div className={styles.achievementCards}>
          {achievements.map((a, i) => (
            <div key={i} className={styles.achievementCard}>
              <span className={styles.achievementIcon}>
                {a.icon === 'trophy' ? '🏆' : a.icon === 'star' ? '⭐' : '🎖️'}
              </span>
              <div className={styles.achievementContent}>
                <h4 className={styles.achievementTitle}>{a.title}</h4>
                <p className={styles.achievementDetail}>{a.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>Let's Build Something Amazing Together</p>
        <div className={styles.footerLinks}>
          <a href={meta.links.github}>GitHub</a>
          <a href={meta.links.linkedin}>LinkedIn</a>
          <a href={`mailto:${meta.email}`}>Email</a>
          {meta.links.resume && (
            <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" download>Resume</a>
          )}
        </div>
        <p className={styles.copyright}>© {new Date().getFullYear()} {meta.name}</p>
      </footer>
    </div>
  );
}