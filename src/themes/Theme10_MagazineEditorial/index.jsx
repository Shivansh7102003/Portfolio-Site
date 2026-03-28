import React from 'react';
import styles from './styles.module.css';

export default function Theme10_MagazineEditorial({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      {/* Masthead */}
      <header className={styles.masthead}>
        <div className={styles.mastheadInner}>
          <p className={styles.mastheadIssue}>Portfolio Edition — {new Date().getFullYear()}</p>
          <div className={styles.mastheadRule} />
          <h1 className={styles.mastheadTitle}>{meta.name}</h1>
          <div className={styles.mastheadRule} />
          <p className={styles.mastheadSubtitle}>{meta.title} — {meta.tagline}</p>
        </div>
      </header>

      {/* Hero / Cover story */}
      <section className={styles.coverStory}>
        <div className={styles.coverInner}>
          <div className={styles.coverGrid}>
            <div className={styles.coverMain}>
              <span className={styles.coverLabel}>Cover Story</span>
              <h2 className={styles.coverHeadline}>
                <span className={styles.dropCap}>{bio.long.charAt(0)}</span>
                {bio.long.slice(1)}
              </h2>
            </div>
            <aside className={styles.coverSidebar}>
              <div className={styles.sidebarBox}>
                <h3 className={styles.sidebarTitle}>Connect</h3>
                <ul className={styles.sidebarLinks}>
                  <li><a href={`mailto:${meta.email}`}>{meta.email}</a></li>
                  <li><a href={meta.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
                  <li><a href={meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
                  {meta.links.resume && (
                    <li><a href={meta.links.resume} target="_blank" rel="noreferrer" download>Resume ↓</a></li>
                  )}
                </ul>
              </div>
              <div className={styles.pullQuote}>
                <blockquote>"{meta.tagline}"</blockquote>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Skills — The Toolkit */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Feature</span>
            <h2 className={styles.sectionHeading}>The Toolkit</h2>
            <div className={styles.sectionRule} />
          </div>
          <div className={styles.toolkitGrid}>
            <div className={styles.toolkitCol}>
              <h3 className={styles.toolkitTier}>Signature Strengths</h3>
              <p className={styles.toolkitDesc}>
                Core competencies refined through years of dedicated practice and real-world application.
              </p>
              <div className={styles.toolkitItems}>
                {skills.tier1.map((s, i) => (
                  <span key={i} className={styles.toolkitItem}>{s.name}</span>
                ))}
              </div>
            </div>
            <div className={styles.toolkitCol}>
              <h3 className={styles.toolkitTier}>Proficient</h3>
              <p className={styles.toolkitDesc}>
                Strong working knowledge with production-level experience across multiple projects.
              </p>
              <div className={styles.toolkitItems}>
                {skills.tier2.map((s, i) => (
                  <span key={i} className={styles.toolkitItem}>{s.name}</span>
                ))}
              </div>
            </div>
            <div className={styles.toolkitCol}>
              <h3 className={styles.toolkitTier}>Emerging Interests</h3>
              <p className={styles.toolkitDesc}>
                Actively exploring new frontiers and expanding the boundaries of expertise.
              </p>
              <div className={styles.toolkitItems}>
                {skills.tier3.map((s, i) => (
                  <span key={i} className={styles.toolkitItem}>{s.name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience — Career narrative */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Profile</span>
            <h2 className={styles.sectionHeading}>The Career Arc</h2>
            <div className={styles.sectionRule} />
          </div>
          <div className={styles.careerList}>
            {experience.map((exp, idx) => (
              <article key={idx} className={styles.careerEntry}>
                <div className={styles.careerNumber}>{String(idx + 1).padStart(2, '0')}</div>
                <div className={styles.careerContent}>
                  <div className={styles.careerHeader}>
                    <h3>{exp.role}</h3>
                    <span className={styles.careerDuration}>{exp.duration}</span>
                  </div>
                  <p className={styles.careerCompany}>{exp.company}</p>
                  {exp.highlights.length > 0 && (
                    <div className={styles.careerBody}>
                      {exp.highlights.map((h, i) => (
                        <p key={i} className={styles.careerHighlight}>{h}</p>
                      ))}
                    </div>
                  )}
                  {exp.metrics.length > 0 && (
                    <div className={styles.careerMetrics}>
                      {exp.metrics.map((m, i) => (
                        <span key={i} className={styles.careerMetric}>{m}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects — Portfolio showcase */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Showcase</span>
            <h2 className={styles.sectionHeading}>Selected Works</h2>
            <div className={styles.sectionRule} />
          </div>
          <div className={styles.worksGrid}>
            {projects.map((proj, idx) => (
              <article key={proj.id} className={`${styles.workCard} ${idx === 0 ? styles.workCardFeatured : ''}`}>
                <div className={styles.workHeader}>
                  <span className={styles.workNumber}>{String(idx + 1).padStart(2, '0')}</span>
                  <div className={styles.workBadges}>
                    <span className={`${styles.workTier} ${
                      proj.tier === 'flagship' ? styles.tierFlagship :
                      proj.tier === 'major' ? styles.tierMajor : styles.tierSide
                    }`}>{proj.tier}</span>
                    <span className={styles.workStatus}>{proj.status}</span>
                  </div>
                </div>
                <h3>{proj.name}</h3>
                <p className={styles.workDesc}>{proj.description}</p>
                <div className={styles.workStack}>
                  {proj.techStack.map((t, i) => (
                    <span key={i}>{t}</span>
                  ))}
                </div>
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className={styles.workLink}>
                    Read more &rarr;
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements — Honors */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Honors</span>
            <h2 className={styles.sectionHeading}>Recognition</h2>
            <div className={styles.sectionRule} />
          </div>
          <div className={styles.honorsGrid}>
            {achievements.map((a, idx) => (
              <div key={idx} className={styles.honorCard}>
                <span className={styles.honorIcon}>{a.icon === 'trophy' ? '🏆' : '📄'}</span>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer — Colophon */}
      <footer className={styles.colophon}>
        <div className={styles.colophonInner}>
          <div className={styles.colophonRule} />
          <div className={styles.colophonGrid}>
            <div>
              <p className={styles.colophonLabel}>Published by</p>
              <p className={styles.colophonName}>{meta.name}</p>
            </div>
            <div>
              <p className={styles.colophonLabel}>Contact</p>
              <a href={`mailto:${meta.email}`} className={styles.colophonLink}>{meta.email}</a>
            </div>
            <div>
              <p className={styles.colophonLabel}>Follow</p>
              <div className={styles.colophonSocial}>
                <a href={meta.links.github} target="_blank" rel="noreferrer">GH</a>
                <a href={meta.links.linkedin} target="_blank" rel="noreferrer">LI</a>
              </div>
            </div>
            {meta.links.resume && (
              <div>
                <p className={styles.colophonLabel}>Resume</p>
                <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.colophonLink} download>Download PDF</a>
              </div>
            )}
          </div>
          <p className={styles.colophonFine}>
            Crafted with care. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
