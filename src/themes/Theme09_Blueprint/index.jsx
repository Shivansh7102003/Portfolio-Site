import React from 'react';
import styles from './styles.module.css';

export default function Theme09_Blueprint({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.root}>
      {/* Grid overlay */}
      <div className={styles.gridOverlay} />

      {/* Header / Title block */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.titleBlock}>
            <div className={styles.titleAnnotation}>
              <span>DWG NO.</span>
              <span className={styles.annoLine} />
              <span>001</span>
            </div>
            <h1 className={styles.name}>{meta.name}</h1>
            <div className={styles.titleMeta}>
              <span className={styles.metaTag}>{meta.title}</span>
              <span className={styles.metaDivider}>|</span>
              <span className={styles.metaTag}>{meta.tagline}</span>
            </div>
            <div className={styles.titleBlock}>
              <div className={styles.revTable}>
                <div className={styles.revRow}>
                  <span className={styles.revLabel}>EMAIL</span>
                  <a href={`mailto:${meta.email}`} className={styles.revValue}>{meta.email}</a>
                </div>
                <div className={styles.revRow}>
                  <span className={styles.revLabel}>GITHUB</span>
                  <a href={meta.links.github} target="_blank" rel="noreferrer" className={styles.revValue}>{meta.links.github}</a>
                </div>
                <div className={styles.revRow}>
                  <span className={styles.revLabel}>LINKEDIN</span>
                  <a href={meta.links.linkedin} target="_blank" rel="noreferrer" className={styles.revValue}>{meta.links.linkedin}</a>
                </div>
                {meta.links.resume && (
                  <div className={styles.revRow}>
                    <span className={styles.revLabel}>RESUME</span>
                    <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.revValue} download>Download PDF</a>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className={styles.titleBorder} />
        </div>
      </header>

      {/* About — Schematic overview */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionNum}>01</span>
            <h2>SCHEMATIC OVERVIEW</h2>
            <div className={styles.sectionDash} />
          </div>
          <div className={styles.specBox}>
            <div className={styles.specLabel}>NOTES:</div>
            <p className={styles.specText}>{bio.long}</p>
          </div>
        </div>
      </section>

      {/* Skills — Component spec */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionNum}>02</span>
            <h2>COMPONENT SPECIFICATIONS</h2>
            <div className={styles.sectionDash} />
          </div>
          <div className={styles.specGrid}>
            <div className={styles.specPanel}>
              <div className={styles.panelHeader}>
                <span>PRIMARY STACK</span>
                <span className={styles.panelStatus}>■ ACTIVE</span>
              </div>
              <div className={styles.panelBody}>
                {skills.tier1.map((s, i) => (
                  <div key={i} className={styles.specItem}>
                    <span className={styles.specDot} />
                    <span>{s.name}</span>
                    <span className={styles.specLine} />
                    <span className={styles.specVal}>100%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.specPanel}>
              <div className={styles.panelHeader}>
                <span>SECONDARY STACK</span>
                <span className={styles.panelStatus}>● STABLE</span>
              </div>
              <div className={styles.panelBody}>
                {skills.tier2.map((s, i) => (
                  <div key={i} className={styles.specItem}>
                    <span className={styles.specDot} />
                    <span>{s.name}</span>
                    <span className={styles.specLine} />
                    <span className={styles.specVal}>75%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.specPanel}>
              <div className={styles.panelHeader}>
                <span>IN DEVELOPMENT</span>
                <span className={styles.panelStatus}>○ EXPERIMENTAL</span>
              </div>
              <div className={styles.panelBody}>
                {skills.tier3.map((s, i) => (
                  <div key={i} className={styles.specItem}>
                    <span className={styles.specDot} />
                    <span>{s.name}</span>
                    <span className={styles.specLine} />
                    <span className={styles.specVal}>40%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience — Assembly timeline */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionNum}>03</span>
            <h2>ASSEMBLY TIMELINE</h2>
            <div className={styles.sectionDash} />
          </div>
          <div className={styles.timeline}>
            {experience.map((exp, idx) => (
              <div key={idx} className={styles.timelineEntry}>
                <div className={styles.timelineRail}>
                  <div className={styles.timelineNode} />
                  {idx < experience.length - 1 && <div className={styles.timelineLine} />}
                </div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h3>{exp.role}</h3>
                    <span className={styles.timelineDate}>{exp.duration}</span>
                  </div>
                  <p className={styles.timelineCompany}>{exp.company}</p>
                  {exp.highlights.length > 0 && (
                    <div className={styles.timelineNotes}>
                      <span className={styles.noteLabel}>SPEC NOTES:</span>
                      <ul>
                        {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                      </ul>
                    </div>
                  )}
                  {exp.metrics.length > 0 && (
                    <div className={styles.timelineMetrics}>
                      {exp.metrics.map((m, i) => (
                        <span key={i} className={styles.metricTag}>{m}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects — Technical drawings */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionNum}>04</span>
            <h2>TECHNICAL DRAWINGS</h2>
            <div className={styles.sectionDash} />
          </div>
          <div className={styles.drawingGrid}>
            {projects.map((proj) => (
              <div key={proj.id} className={styles.drawingCard}>
                <div className={styles.drawingHeader}>
                  <span className={styles.drawingId}>DWG-{String(proj.id).padStart(3, '0')}</span>
                  <span className={styles.drawingScale}>{proj.status.toUpperCase()}</span>
                </div>
                <div className={styles.drawingBody}>
                  <h3>{proj.name}</h3>
                  <p>{proj.description}</p>
                </div>
                <div className={styles.drawingFooter}>
                  <div className={styles.drawingMaterials}>
                    <span className={styles.materialLabel}>MATERIALS:</span>
                    <div className={styles.materialTags}>
                      {proj.techStack.map((t, i) => (
                        <span key={i}>{t}</span>
                      ))}
                    </div>
                  </div>
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noreferrer" className={styles.drawingLink}>
                      VIEW BLUEPRINT &rarr;
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements — Certifications */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionNum}>05</span>
            <h2>CERTIFICATIONS & APPROVALS</h2>
            <div className={styles.sectionDash} />
          </div>
          <div className={styles.certGrid}>
            {achievements.map((a, idx) => (
              <div key={idx} className={styles.certCard}>
                <div className={styles.certStamp}>{a.icon === 'trophy' ? '🏆' : '📄'}</div>
                <div className={styles.certInfo}>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </div>
                <div className={styles.certCorner} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer — Title block */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBlock}>
            <div className={styles.footerRow}>
              <span className={styles.footerLabel}>DESIGNED BY</span>
              <span>{meta.name}</span>
            </div>
            <div className={styles.footerRow}>
              <span className={styles.footerLabel}>CONTACT</span>
              <span>{meta.email}</span>
            </div>
            <div className={styles.footerRow}>
              <span className={styles.footerLabel}>SCALE</span>
              <span>1:1</span>
            </div>
            {meta.links.resume && (
              <div className={styles.footerRow}>
                <span className={styles.footerLabel}>RESUME</span>
                <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.drawingLink} download>Download PDF</a>
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
