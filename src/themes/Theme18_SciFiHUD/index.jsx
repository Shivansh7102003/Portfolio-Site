import styles from './styles.module.css';

export default function Theme18_SciFiHUD({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      <div className={styles.hudOverlay}>
        <div className={styles.scanLine} />
        <div className={styles.cornerTopLeft} />
        <div className={styles.cornerTopRight} />
        <div className={styles.cornerBottomLeft} />
        <div className={styles.cornerBottomRight} />
        <div className={styles.gridLines} />
      </div>

      <header className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.ringContainer}>
            <div className={styles.hudRing}>
              <div className={styles.ringInner} />
            </div>
            <div className={styles.ringData}>
              <span className={styles.dataLabel}>NAME</span>
              <span className={styles.dataValue}>{meta.name}</span>
            </div>
          </div>
          <div className={styles.heroInfo}>
            <h1 className={styles.name}>// {meta.name}</h1>
            <p className={styles.title}>{meta.title}</p>
            <div className={styles.taglineBox}>
              <span className={styles.taglineLabel}>TAGLINE</span>
              <p className={styles.tagline}>{meta.tagline}</p>
            </div>
          </div>
          <div className={styles.heroLinks}>
            <a href={meta.links.github} className={styles.linkBtn}>
              <span className={styles.linkIcon}>⬡</span>
              <span>REPO</span>
            </a>
            <a href={meta.links.linkedin} className={styles.linkBtn}>
              <span className={styles.linkIcon}>⬡</span>
              <span>CONNECT</span>
            </a>
            <a href={`mailto:${meta.email}`} className={styles.linkBtn}>
              <span className={styles.linkIcon}>⬡</span>
              <span>CONTACT</span>
            </a>
            {meta.links.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} download>
                <span className={styles.linkIcon}>⬡</span>
                <span>RESUME</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>01</span>
          <h2 className={styles.sectionTitle}>PROFILE_DATA</h2>
        </div>
        <div className={styles.hudPanel}>
          <p className={styles.bio}>{bio.long || bio.medium}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>02</span>
          <h2 className={styles.sectionTitle}>SKILL_MATRIX</h2>
        </div>
        <div className={styles.skillsGrid}>
          <div className={styles.skillBlock}>
            <div className={styles.blockHeader}>
              <span>CORE_MODULES</span>
            </div>
            <div className={styles.skillList}>
              {skills.tier1.map(s => (
                <span key={s.name} className={styles.skillItem}>{`> ${s.name}`}</span>
              ))}
            </div>
          </div>
          <div className={styles.skillBlock}>
            <div className={styles.blockHeader}>
              <span>FRAMEWORK_LIBS</span>
            </div>
            <div className={styles.skillList}>
              {skills.tier2.map(s => (
                <span key={s.name} className={styles.skillItem}>{`> ${s.name}`}</span>
              ))}
            </div>
          </div>
          <div className={styles.skillBlock}>
            <div className={styles.blockHeader}>
              <span>TOOLKIT</span>
            </div>
            <div className={styles.skillList}>
              {skills.tier3.map(s => (
                <span key={s.name} className={styles.skillItem}>{`> ${s.name}`}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>03</span>
          <h2 className={styles.sectionTitle}>MISSION_LOG</h2>
        </div>
        <div className={styles.missionLog}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.missionCard}>
              <div className={styles.missionIndex}>
                <span>0{i + 1}</span>
              </div>
              <div className={styles.missionContent}>
                <p className={styles.missionRole}>{exp.role}</p>
                <p className={styles.missionCompany}>{exp.company}</p>
                <p className={styles.missionDuration}>{exp.duration}</p>
                <div className={styles.missionMetrics}>
                  {exp.metrics.slice(0, 2).map((m, j) => (
                    <span key={j} className={styles.metricItem}>◆ {m}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>04</span>
          <h2 className={styles.sectionTitle}>PROJECT_ARCHIVE</h2>
        </div>
        <div className={styles.projectArchive}>
          {projects.filter(p => p.tier === 'flagship').map(p => (
            <div key={p.id} className={styles.projectUnit}>
              <div className={styles.unitHeader}>
                <span className={`${styles.unitStatus} ${styles[p.status]}`} />
                <span className={styles.unitName}>{p.name}</span>
              </div>
              <p className={styles.unitDesc}>{p.description}</p>
              <div className={styles.unitTech}>
                {p.techStack.slice(0, 4).map(t => (
                  <span key={t} className={styles.techItem}>{t}</span>
                ))}
              </div>
              {p.githubUrl && (
                <a href={p.githubUrl} className={styles.unitLink}>ACCESS REPO →</a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>05</span>
          <h2 className={styles.sectionTitle}>DECORATION_AWARDS</h2>
        </div>
        <div className={styles.awardsGrid}>
          {achievements.map((a, i) => (
            <div key={i} className={styles.awardUnit}>
              <div className={styles.awardIcon}>
                {a.icon === 'trophy' ? '🏆' : a.icon === 'star' ? '⭐' : '🎖️'}
              </div>
              <div className={styles.awardContent}>
                <p className={styles.awardTitle}>{a.title}</p>
                <p className={styles.awardDetail}>{a.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerFrame}>
          <p className={styles.footerText}>// TRANSMISSION_COMPLETE</p>
          <div className={styles.footerLinks}>
            <a href={meta.links.github}>GITHUB</a>
            <span className={styles.footerDivider}>|</span>
            <a href={meta.links.linkedin}>LINKEDIN</a>
            <span className={styles.footerDivider}>|</span>
            <a href={`mailto:${meta.email}`}>EMAIL</a>
            {meta.links.resume && (
              <>
                <span className={styles.footerDivider}>|</span>
                <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" download>RESUME</a>
              </>
            )}
          </div>
          <p className={styles.copyright}>© {new Date().getFullYear()} {meta.name} // SYSTEM_READY</p>
        </div>
      </footer>
    </div>
  );
}