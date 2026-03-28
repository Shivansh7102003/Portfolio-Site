import styles from './styles.module.css';

export default function Theme02_Terminal({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      <div className={styles.scanline} />

      <section className={styles.hero}>
        <div className={styles.terminal}>
          <div className={styles.terminalBar}>
            <span className={styles.dot} style={{ background: '#ff5f56' }} />
            <span className={styles.dot} style={{ background: '#ffbd2e' }} />
            <span className={styles.dot} style={{ background: '#27c93f' }} />
            <span className={styles.terminalTitle}>shivansh@portfolio ~</span>
          </div>
          <div className={styles.terminalBody}>
            <p className={styles.prompt}><span className={styles.user}>visitor@portfolio</span>:<span className={styles.path}>~</span>$ whoami</p>
            <h1 className={styles.name}>{meta.name}</h1>
            <p className={styles.title}>{meta.title}</p>
            <p className={styles.prompt}><span className={styles.user}>visitor@portfolio</span>:<span className={styles.path}>~</span>$ cat tagline.txt</p>
            <p className={styles.tagline}>{meta.tagline}</p>
            <p className={styles.prompt}><span className={styles.user}>visitor@portfolio</span>:<span className={styles.path}>~</span>$ ls links/</p>
            <div className={styles.links}>
              <a href={meta.links.github}>github/</a>
              <a href={meta.links.linkedin}>linkedin/</a>
              <a href={`mailto:${meta.email}`}>email/</a>
              {meta.links.resume && <a href={meta.links.resume}>resume/</a>}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.cmd}>cat about.md</p>
        <h2 className={styles.sectionTitle}># About</h2>
        <p className={styles.bio}>{bio.medium}</p>
      </section>

      <section className={styles.section}>
        <p className={styles.cmd}>cat skills.json | jq .</p>
        <h2 className={styles.sectionTitle}># Skills</h2>
        <div className={styles.skillGroup}>
          <p className={styles.skillLabel}>{"// Tier 1 — Core"}</p>
          <div className={styles.skillsGrid}>
            {skills.tier1.map(s => (
              <span key={s.name} className={styles.skillBadge}>{s.name}</span>
            ))}
          </div>
        </div>
        <div className={styles.skillGroup}>
          <p className={styles.skillLabel}>{"// Tier 2 — Frameworks & Libraries"}</p>
          <div className={styles.skillsGrid}>
            {skills.tier2.map(s => (
              <span key={s.name} className={styles.skillTag}>{s.name}</span>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.cmd}>history --experience</p>
        <h2 className={styles.sectionTitle}># Experience</h2>
        {experience.map(exp => (
          <div key={exp.company} className={styles.expCard}>
            <p className={styles.expRole}>{">"} {exp.role} @ {exp.company}</p>
            <p className={styles.expDuration}>{exp.duration}</p>
            <div className={styles.metrics}>
              {exp.metrics.map(m => <span key={m} className={styles.metric}>[{m}]</span>)}
            </div>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <p className={styles.cmd}>ls projects/ --flagship</p>
        <h2 className={styles.sectionTitle}># Projects</h2>
        {projects.filter(p => p.tier === 'flagship').map(p => (
          <div key={p.id} className={styles.projectCard}>
            <div className={styles.projectHeader}>
              <span className={styles.projectName}>{p.name}</span>
              <span className={`${styles.statusDot} ${styles[p.status]}`} />
            </div>
            <p className={styles.projectDesc}>{p.description}</p>
            <p className={styles.projectTech}>stack: [{p.techStack.join(', ')}]</p>
            {p.githubUrl && (
              <a href={p.githubUrl} className={styles.repoLink}>{">"} cd {p.name.toLowerCase().replace(/\s+/g, '-')}/</a>
            )}
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <p className={styles.cmd}>grep -i achievement *</p>
        <h2 className={styles.sectionTitle}># Achievements</h2>
        {achievements.map(a => (
          <div key={a.title} className={styles.achievement}>
            <span>{a.icon === 'trophy' ? '★' : '◆'}</span>
            <div>
              <strong>{a.title}</strong>
              <p>{a.detail}</p>
            </div>
          </div>
        ))}
      </section>

      <footer className={styles.footer}>
        <p className={styles.prompt}>
          <span className={styles.user}>visitor@portfolio</span>:<span className={styles.path}>~</span>$ echo "Thanks for visiting!"
        </p>
        <p className={styles.thanks}>Thanks for visiting!</p>
        <p className={styles.prompt}>
          <span className={styles.cursor}>█</span>
        </p>
      </footer>
    </div>
  );
}
