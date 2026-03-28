import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

function FoldReveal({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`${styles.foldReveal} ${visible ? styles.folded : ''}`}
    >
      <div className={styles.foldTop} />
      <div className={styles.foldBottom}>
        {children}
      </div>
    </div>
  );
}

function PaperCard({ children, fold = 'top-right', className = '' }) {
  return (
    <div className={`${styles.paperCard} ${styles[`fold_${fold}`]} ${className}`}>
      <div className={styles.foldCorner} />
      {children}
    </div>
  );
}

function ProgressFold({ label, value }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.progressFold}>
      <div className={styles.progressHeader}>
        <span>{label}</span>
        <span className={styles.progressValue}>{value}%</span>
      </div>
      <div className={styles.progressTrack}>
        <div
          className={styles.progressFill}
          style={{ width: visible ? `${value}%` : '0%' }}
        />
        <div
          className={styles.progressCrease}
          style={{ left: '25%' }}
        />
        <div
          className={styles.progressCrease}
          style={{ left: '50%' }}
        />
        <div
          className={styles.progressCrease}
          style={{ left: '75%' }}
        />
      </div>
    </div>
  );
}

export default function Theme13_OrigamiPaper({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.paper}>
      {/* Texture overlay */}
      <div className={styles.textureOverlay} />

      {/* Navigation - like a paper tab divider */}
      <nav className={styles.nav}>
        <div className={styles.navBrand}>
          <div className={styles.navCrane}>&#9978;</div>
          <span>{meta?.name || 'Portfolio'}</span>
        </div>
        <div className={styles.navTabs}>
          {['About', 'Skills', 'Experience', 'Projects', 'Achievements'].map((s, i) => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              className={styles.navTab}
              style={{ '--tab-index': i }}
            >
              {s}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero - folded paper style */}
      <section className={styles.hero}>
        <div className={styles.heroSheet}>
          <div className={styles.heroFoldLine} />
          <div className={styles.heroContent}>
            <div className={styles.heroStamp}>
              <span>Portfolio</span>
            </div>
            <h1 className={styles.heroName}>{meta?.name || 'Origami Artist'}</h1>
            <div className={styles.heroDivider}>
              <span className={styles.heroDividerLine} />
              <span className={styles.heroDividerDot} />
              <span className={styles.heroDividerLine} />
            </div>
            <p className={styles.heroTitle}>{meta?.title}</p>
            <p className={styles.heroTagline}>{meta?.tagline}</p>
            <div className={styles.heroActions}>
              <a href="#about" className={styles.heroBtnPrimary}>Unfold Story</a>
              <a href="#projects" className={styles.heroBtnSecondary}>View Creations</a>
              {meta?.links?.resume && (
                <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.heroBtnSecondary} download>Resume ↓</a>
              )}
            </div>
          </div>
          <div className={styles.heroDecoration}>
            <div className={styles.cranes}>
              <span className={styles.crane} style={{ '--crane-delay': '0s', '--crane-x': '20%', '--crane-y': '30%' }}>&#9978;</span>
              <span className={styles.crane} style={{ '--crane-delay': '1.5s', '--crane-x': '70%', '--crane-y': '20%' }}>&#9978;</span>
              <span className={styles.crane} style={{ '--crane-delay': '3s', '--crane-x': '85%', '--crane-y': '60%' }}>&#9978;</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={styles.section}>
        <FoldReveal>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionNum}>01</span>
            <span className={styles.sectionFoldMark}>&#9670;</span>
          </div>
          <h2 className={styles.sectionTitle}>The Story</h2>
          <div className={styles.aboutLayout}>
            <PaperCard fold="top-right">
              <h3 className={styles.cardHeading}>About Me</h3>
              <p className={styles.cardText}>{bio?.medium || bio?.short || 'A passionate developer.'}</p>
            </PaperCard>
            <PaperCard fold="bottom-left">
              <h3 className={styles.cardHeading}>Find Me</h3>
              <p className={styles.cardText}>{meta?.email}</p>
              <div className={styles.cardLinks}>
                {meta?.links?.github && (
                  <a href={meta.links.github} target="_blank" rel="noreferrer" className={styles.cardLink}>
                    &#9679; GitHub
                  </a>
                )}
                {meta?.links?.linkedin && (
                  <a href={meta.links.linkedin} target="_blank" rel="noreferrer" className={styles.cardLink}>
                    &#9679; LinkedIn
                  </a>
                )}
                {meta?.links?.resume && (
                  <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.cardLink} download>
                    &#9679; Resume
                  </a>
                )}
              </div>
            </PaperCard>
          </div>
        </FoldReveal>
      </section>

      {/* Skills */}
      <section id="skills" className={styles.section}>
        <FoldReveal delay={100}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionNum}>02</span>
            <span className={styles.sectionFoldMark}>&#9670;</span>
          </div>
          <h2 className={styles.sectionTitle}>Craft &amp; Technique</h2>
          <div className={styles.skillsLayout}>
            <PaperCard fold="top-right" className={styles.skillsCol}>
              <h3 className={styles.tierLabel}>&#10022; Expert Fold</h3>
              {(skills?.tier1 || []).map((s, i) => (
                <ProgressFold key={s.name} label={s.name} value={95 - i * 5} />
              ))}
            </PaperCard>
            <PaperCard fold="top-left" className={styles.skillsCol}>
              <h3 className={styles.tierLabel}>&#10023; Practiced</h3>
              {(skills?.tier2 || []).map((s, i) => (
                <ProgressFold key={s.name} label={s.name} value={80 - i * 5} />
              ))}
            </PaperCard>
            <PaperCard fold="bottom-right" className={styles.skillsCol}>
              <h3 className={styles.tierLabel}>&#10024; Learning</h3>
              {(skills?.tier3 || []).map((s, i) => (
                <ProgressFold key={s.name} label={s.name} value={65 - i * 5} />
              ))}
            </PaperCard>
          </div>
        </FoldReveal>
      </section>

      {/* Experience */}
      <section id="experience" className={styles.section}>
        <FoldReveal delay={100}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionNum}>03</span>
            <span className={styles.sectionFoldMark}>&#9670;</span>
          </div>
          <h2 className={styles.sectionTitle}>Journey Folds</h2>
          <div className={styles.expStack}>
            {(experience || []).map((exp, i) => (
              <PaperCard key={i} fold={i % 2 === 0 ? 'top-right' : 'top-left'} className={styles.expCard}>
                <div className={styles.expTop}>
                  <div>
                    <h3 className={styles.expRole}>{exp.role}</h3>
                    <p className={styles.expCompany}>{exp.company}</p>
                  </div>
                  <span className={styles.expDuration}>{exp.duration}</span>
                </div>
                <div className={styles.expFoldLine} />
                <ul className={styles.expHighlights}>
                  {(exp.highlights || []).map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
                {exp.metrics && exp.metrics.length > 0 && (
                  <div className={styles.expMetrics}>
                    {exp.metrics.map((m, j) => (
                      <span key={j} className={styles.expMetric}>{m}</span>
                    ))}
                  </div>
                )}
              </PaperCard>
            ))}
          </div>
        </FoldReveal>
      </section>

      {/* Projects */}
      <section id="projects" className={styles.section}>
        <div className={styles.sectionLabel}>
          <span className={styles.sectionNum}>04</span>
          <span className={styles.sectionFoldMark}>&#9670;</span>
        </div>
        <h2 className={styles.sectionTitle}>Paper Creations</h2>
        <div className={styles.projectsGrid}>
          {(projects || []).map((proj, i) => (
            <PaperCard
              key={proj.id || i}
              fold={['top-right', 'top-left', 'bottom-right', 'bottom-left'][i % 4]}
              className={styles.projectCard}
            >
              <div className={styles.projectHeader}>
                <span className={styles.projectStatus} data-status={proj.status}>{proj.status}</span>
                <span className={styles.projectNum}>#{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className={styles.projectName}>{proj.name}</h3>
              <p className={styles.projectDesc}>{proj.description}</p>
              <div className={styles.projectTech}>
                {(proj.techStack || []).map((t) => (
                  <span key={t} className={styles.techPill}>{t}</span>
                ))}
              </div>
              {proj.githubUrl && (
                <a href={proj.githubUrl} target="_blank" rel="noreferrer" className={styles.projectLink}>
                  Unfold &#8594;
                </a>
              )}
            </PaperCard>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className={styles.section}>
        <FoldReveal delay={100}>
          <div className={styles.sectionLabel}>
            <span className={styles.sectionNum}>05</span>
            <span className={styles.sectionFoldMark}>&#9670;</span>
          </div>
          <h2 className={styles.sectionTitle}>Ribbons &amp; Seals</h2>
          <div className={styles.achievementsRow}>
            {(achievements || []).map((ach, i) => (
              <div key={i} className={styles.achievementFold}>
                <div className={styles.achievementInner}>
                  <span className={styles.achievementIcon}>{ach.icon || '&#127942;'}</span>
                  <h4 className={styles.achievementTitle}>{ach.title}</h4>
                  <p className={styles.achievementDetail}>{ach.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </FoldReveal>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerFold} />
        <div className={styles.footerContent}>
          <div className={styles.footerCrane}>&#9978;</div>
          <p className={styles.footerName}>{meta?.name}</p>
          <p className={styles.footerText}>Crafted with care, like paper folds.</p>
          <div className={styles.footerLinks}>
            {meta?.links?.github && <a href={meta.links.github} target="_blank" rel="noreferrer">GitHub</a>}
            {meta?.links?.linkedin && <a href={meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {meta?.email && <a href={`mailto:${meta.email}`}>Email</a>}
            {meta?.links?.resume && <a href={meta.links.resume} target="_blank" rel="noreferrer" download>Resume</a>}
          </div>
          <p className={styles.footerCopy}>&copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
