import styles from './styles.module.css';

export default function Theme01_NeuralNetwork({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      <div className={styles.bgNodes}>
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className={styles.node} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 3}s`
          }} />
        ))}
      </div>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.name}>{meta.name}</h1>
          <p className={styles.title}>{meta.title}</p>
          <p className={styles.tagline}>{meta.tagline}</p>
          <div className={styles.links}>
            <a href={meta.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer">Resume</a>
            )}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>About</h2>
        <p className={styles.bio}>{bio.medium}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Skills</h2>
        <div className={styles.skillsGrid}>
          {skills.tier1.map(s => (
            <span key={s.name} className={styles.skillBadge}>{s.name}</span>
          ))}
        </div>
        <div className={styles.skillsSecondary}>
          {skills.tier2.map(s => (
            <span key={s.name} className={styles.skillTag}>{s.name}</span>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        {experience.map(exp => (
          <div key={exp.company} className={styles.expCard}>
            <div className={styles.expHeader}>
              <h3>{exp.role}</h3>
              <span className={styles.company}>{exp.company}</span>
            </div>
            <p className={styles.duration}>{exp.duration}</p>
            <div className={styles.metrics}>
              {exp.metrics.map(m => <span key={m} className={styles.metric}>{m}</span>)}
            </div>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Projects</h2>
        <div className={styles.projectsGrid}>
          {projects.filter(p => p.tier === 'flagship').map(p => (
            <div key={p.id} className={styles.projectCard}>
              <div className={styles.projectHeader}>
                <h3>{p.name}</h3>
                <span className={`${styles.status} ${styles[p.status]}`}>
                  {p.status === 'in-progress' ? 'Currently Exploring' : 'Complete'}
                </span>
              </div>
              <p>{p.description}</p>
              <div className={styles.techStack}>
                {p.techStack.map(t => <span key={t}>{t}</span>)}
              </div>
              {p.githubUrl && (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.repoLink}>
                  View Repository →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Achievements</h2>
        <div className={styles.achievements}>
          {achievements.map(a => (
            <div key={a.title} className={styles.achievement}>
              <span className={styles.achIcon}>{a.icon === 'trophy' ? '🏆' : '📄'}</span>
              <div>
                <strong>{a.title}</strong>
                <p>{a.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>{meta.name} — {meta.title}</p>
        <div className={styles.footerLinks}>
          <a href={`mailto:${meta.email}`}>{meta.email}</a>
          <a href={meta.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          {meta.links.resume && (
            <a href={meta.links.resume} target="_blank" rel="noopener noreferrer">Resume</a>
          )}
        </div>
      </footer>
    </div>
  );
}
