import styles from './styles.module.css';

export default function Theme15_VintageTypewriter({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      <div className={styles.paperTexture} />
      
      <header className={styles.hero}>
        <div className={styles.typedHeader}>
          <p className={styles.typewriterText}>{">"} Personal Portfolio</p>
          <p className={styles.typewriterText}>{">"} Est. {new Date().getFullYear()}</p>
        </div>
        <h1 className={styles.name}>{meta.name}</h1>
        <p className={styles.title}>{meta.title}</p>
        <p className={styles.tagline}>— {meta.tagline} —</p>
        <div className={styles.decorativeLine} />
        <div className={styles.links}>
          <a href={meta.links.github} className={styles.linkItem}>github</a>
          <span className={styles.separator}>|</span>
          <a href={meta.links.linkedin} className={styles.linkItem}>linkedin</a>
          <span className={styles.separator}>|</span>
          <a href={`mailto:${meta.email}`} className={styles.linkItem}>email</a>
          {meta.links.resume && (
            <>
              <span className={styles.separator}>|</span>
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.linkItem} download>resume ↓</a>
            </>
          )}
        </div>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>📋 About</h2>
        <div className={styles.paperCard}>
          <p className={styles.bio}>{bio.long || bio.medium}</p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>🗝️ Skills</h2>
        <div className={styles.skillPaper}>
          <div className={styles.skillGroup}>
            <p className={styles.skillHeader}>▸ Primary</p>
            <ul className={styles.skillList}>
              {skills.tier1.map(s => (
                <li key={s.name} className={styles.skillItem}>{s.name}</li>
              ))}
            </ul>
          </div>
          <div className={styles.skillGroup}>
            <p className={styles.skillHeader}>▸ Secondary</p>
            <ul className={styles.skillList}>
              {skills.tier2.map(s => (
                <li key={s.name} className={styles.skillItem}>{s.name}</li>
              ))}
            </ul>
          </div>
          <div className={styles.skillGroup}>
            <p className={styles.skillHeader}>▸ Tools</p>
            <ul className={styles.skillList}>
              {skills.tier3.map(s => (
                <li key={s.name} className={styles.skillItem}>{s.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>📜 Experience</h2>
        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineMarker}>●</div>
              <div className={styles.expPaper}>
                <p className={styles.expRole}>{exp.role}</p>
                <p className={styles.expCompany}>@ {exp.company}</p>
                <p className={styles.expDuration}>{exp.duration}</p>
                <ul className={styles.expHighlights}>
                  {exp.highlights.slice(0, 2).map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>📁 Projects</h2>
        <div className={styles.folderGrid}>
          {projects.filter(p => p.tier === 'flagship').map(p => (
            <div key={p.id} className={styles.folderCard}>
              <div className={styles.folderTab}>📁</div>
              <p className={styles.projectName}>{p.name}</p>
              <p className={styles.projectDesc}>{p.description}</p>
              <div className={styles.projectTech}>
                [{p.techStack.slice(0, 3).join(', ')}]
              </div>
              {p.githubUrl && (
                <a href={p.githubUrl} className={styles.repoLink}>→ View Project</a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>🏆 Achievements</h2>
        <div className={styles.achievementList}>
          {achievements.map((a, i) => (
            <div key={i} className={styles.achievementCard}>
              <span className={styles.achievementIcon}>
                {a.icon === 'trophy' ? '🏆' : a.icon === 'star' ? '⭐' : '🎖️'}
              </span>
              <div className={styles.achievementText}>
                <p className={styles.achievementTitle}>{a.title}</p>
                <p className={styles.achievementDetail}>{a.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.decorativeLine} />
        <p className={styles.footerText}>— {meta.name} —</p>
        <p className={styles.footerSubtext}>Portfolio Typewritten with ♥</p>
      </footer>
    </div>
  );
}