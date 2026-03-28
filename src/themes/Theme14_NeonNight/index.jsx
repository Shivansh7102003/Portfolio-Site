import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

function GlowText({ children, color = 'pink', as: Tag = 'span' }) {
  return (
    <Tag className={`${styles.glowText} ${styles[`glow_${color}`]}`}>
      {children}
    </Tag>
  );
}

function NeonBorder({ children, color = 'pink', className = '' }) {
  return (
    <div className={`${styles.neonBorder} ${styles[`border_${color}`]} ${className}`}>
      {children}
    </div>
  );
}

function GlitchReveal({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`${styles.glitchReveal} ${visible ? styles.revealed : ''}`}
    >
      {children}
    </div>
  );
}

function NeonProgress({ label, value, color = 'pink' }) {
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
    <div ref={ref} className={styles.neonProgress}>
      <div className={styles.progressInfo}>
        <span className={styles.progressLabel}>{label}</span>
        <span className={`${styles.progressPct} ${styles[`glow_${color}`]}`}>{value}%</span>
      </div>
      <div className={styles.progressTrack}>
        <div
          className={`${styles.progressFill} ${styles[`fill_${color}`]}`}
          style={{ width: visible ? `${value}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Theme14_NeonNight({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  return (
    <div className={styles.neon}>
      {/* Scanlines */}
      <div className={styles.scanlines} />

      {/* Navigation */}
      <nav className={styles.nav}>
        <a href="#" className={styles.navLogo}>
          <span className={styles.navSlash}>//</span>
          {meta?.name || 'NEON'}
        </a>
        <div className={styles.navLinks}>
          {['About', 'Skills', 'Experience', 'Projects', 'Achievements'].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} className={styles.navLink}>
              <span className={styles.navLinkNum}>0</span>{s}
            </a>
          ))}
        </div>
        <div className={styles.navCta}>
          <a href={`mailto:${meta?.email}`} className={styles.navBtn}>Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroLeft}>
            <div className={styles.heroStatus}>
              <span className={styles.statusDot} />
              Available for work
            </div>
            <h1 className={styles.heroName}>
              <span className={styles.heroLine1}>{meta?.name?.split(' ')[0] || 'First'}</span>
              <GlowText color="pink" as="span" className={styles.heroLine2}>
                {meta?.name?.split(' ').slice(1).join(' ') || 'Last'}
              </GlowText>
            </h1>
            <p className={styles.heroTitle}>{meta?.title || 'Developer'}</p>
            <p className={styles.heroTagline}>{meta?.tagline}</p>
            <div className={styles.heroButtons}>
              <a href="#projects" className={styles.btnPrimary}>
                <span className={styles.btnGlitch}>View Projects</span>
              </a>
              <a href="#about" className={styles.btnOutline}>
                About Me
              </a>
              {meta?.links?.resume && (
                <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.btnOutline} download>
                  Resume ↓
                </a>
              )}
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardHeader}>
                <span className={styles.cardDot} style={{ background: '#FF6B6B' }} />
                <span className={styles.cardDot} style={{ background: '#FFE66D' }} />
                <span className={styles.cardDot} style={{ background: '#4ECDC4' }} />
              </div>
              <pre className={styles.heroCode}>
{`const developer = {
  name: "${meta?.name || ''}",
  role: "${meta?.title || ''}",
  status: "coding",
  coffee: Infinity
};`}
              </pre>
            </div>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <span className={styles.scrollLine} />
          <span className={styles.scrollText}>scroll</span>
        </div>
      </section>

      {/* About */}
      <section id="about" className={styles.section}>
        <GlitchReveal>
          <div className={styles.sectionTag}>
            <span className={styles.tagBrackets}>[</span>
            01
            <span className={styles.tagBrackets}>]</span>
          </div>
          <h2 className={styles.sectionTitle}>
            <GlowText color="teal">About</GlowText> Me
          </h2>
          <div className={styles.aboutGrid}>
            <NeonBorder color="pink">
              <div className={styles.aboutCard}>
                <h3 className={styles.aboutHeading}>Bio</h3>
                <p className={styles.aboutText}>{bio?.medium || bio?.short}</p>
              </div>
            </NeonBorder>
            <NeonBorder color="teal">
              <div className={styles.aboutCard}>
                <h3 className={styles.aboutHeading}>Connect</h3>
                <p className={styles.aboutText}>{meta?.email}</p>
                <div className={styles.aboutLinks}>
                  {meta?.links?.github && (
                    <a href={meta.links.github} target="_blank" rel="noreferrer" className={styles.aboutLink}>
                      &#9654; GitHub
                    </a>
                  )}
                  {meta?.links?.linkedin && (
                    <a href={meta.links.linkedin} target="_blank" rel="noreferrer" className={styles.aboutLink}>
                      &#9654; LinkedIn
                    </a>
                  )}
                  {meta?.links?.resume && (
                    <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.aboutLink} download>
                      &#9654; Resume
                    </a>
                  )}
                </div>
              </div>
            </NeonBorder>
          </div>
        </GlitchReveal>
      </section>

      {/* Skills */}
      <section id="skills" className={styles.section}>
        <GlitchReveal>
          <div className={styles.sectionTag}>
            <span className={styles.tagBrackets}>[</span>
            02
            <span className={styles.tagBrackets}>]</span>
          </div>
          <h2 className={styles.sectionTitle}>
            <GlowText color="yellow">Tech</GlowText> Stack
          </h2>
          <div className={styles.skillsGrid}>
            <NeonBorder color="pink">
              <div className={styles.skillCard}>
                <h3 className={styles.skillTierTitle}>&#9670; Primary</h3>
                {(skills?.tier1 || []).map((s, i) => (
                  <NeonProgress key={s.name} label={s.name} value={95 - i * 4} color="pink" />
                ))}
              </div>
            </NeonBorder>
            <NeonBorder color="teal">
              <div className={styles.skillCard}>
                <h3 className={styles.skillTierTitle}>&#9670; Secondary</h3>
                {(skills?.tier2 || []).map((s, i) => (
                  <NeonProgress key={s.name} label={s.name} value={80 - i * 4} color="teal" />
                ))}
              </div>
            </NeonBorder>
            <NeonBorder color="yellow">
              <div className={styles.skillCard}>
                <h3 className={styles.skillTierTitle}>&#9670; Auxiliary</h3>
                {(skills?.tier3 || []).map((s, i) => (
                  <NeonProgress key={s.name} label={s.name} value={65 - i * 4} color="yellow" />
                ))}
              </div>
            </NeonBorder>
          </div>
        </GlitchReveal>
      </section>

      {/* Experience */}
      <section id="experience" className={styles.section}>
        <GlitchReveal>
          <div className={styles.sectionTag}>
            <span className={styles.tagBrackets}>[</span>
            03
            <span className={styles.tagBrackets}>]</span>
          </div>
          <h2 className={styles.sectionTitle}>
            <GlowText color="pink">Work</GlowText> History
          </h2>
          <div className={styles.expTimeline}>
            {(experience || []).map((exp, i) => (
              <div key={i} className={styles.expItem}>
                <div className={styles.expConnector}>
                  <span className={styles.expNode} />
                  {i < (experience?.length || 0) - 1 && <span className={styles.expLine} />}
                </div>
                <NeonBorder color={i % 2 === 0 ? 'pink' : 'teal'} className={styles.expContent}>
                  <div className={styles.expTop}>
                    <div>
                      <h3 className={styles.expRole}>{exp.role}</h3>
                      <p className={styles.expCompany}>{exp.company}</p>
                    </div>
                    <span className={styles.expDuration}>{exp.duration}</span>
                  </div>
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
                </NeonBorder>
              </div>
            ))}
          </div>
        </GlitchReveal>
      </section>

      {/* Projects */}
      <section id="projects" className={styles.section}>
        <GlitchReveal>
          <div className={styles.sectionTag}>
            <span className={styles.tagBrackets}>[</span>
            04
            <span className={styles.tagBrackets}>]</span>
          </div>
          <h2 className={styles.sectionTitle}>
            <GlowText color="teal">Projects</GlowText>
          </h2>
          <div className={styles.projectsGrid}>
            {(projects || []).map((proj, i) => (
              <NeonBorder
                key={proj.id || i}
                color={['pink', 'teal', 'yellow'][i % 3]}
              >
                <div className={styles.projectCard}>
                  <div className={styles.projectTop}>
                    <span className={styles.projectIndex}>#{String(i + 1).padStart(2, '0')}</span>
                    <span className={styles.projectStatus} data-status={proj.status}>{proj.status}</span>
                  </div>
                  <h3 className={styles.projectName}>{proj.name}</h3>
                  <p className={styles.projectDesc}>{proj.description}</p>
                  <div className={styles.projectTech}>
                    {(proj.techStack || []).map((t) => (
                      <span key={t} className={styles.techChip}>{t}</span>
                    ))}
                  </div>
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noreferrer" className={styles.projectLink}>
                      <span className={styles.linkArrow}>&#8594;</span> Source Code
                    </a>
                  )}
                </div>
              </NeonBorder>
            ))}
          </div>
        </GlitchReveal>
      </section>

      {/* Achievements */}
      <section id="achievements" className={styles.section}>
        <GlitchReveal>
          <div className={styles.sectionTag}>
            <span className={styles.tagBrackets}>[</span>
            05
            <span className={styles.tagBrackets}>]</span>
          </div>
          <h2 className={styles.sectionTitle}>
            <GlowText color="yellow">Achievements</GlowText>
          </h2>
          <div className={styles.achievementsGrid}>
            {(achievements || []).map((ach, i) => (
              <NeonBorder key={i} color={['pink', 'teal', 'yellow'][i % 3]}>
                <div className={styles.achievementCard}>
                  <span className={styles.achievementIcon}>{ach.icon || '&#9733;'}</span>
                  <h4 className={styles.achievementTitle}>{ach.title}</h4>
                  <p className={styles.achievementDetail}>{ach.detail}</p>
                </div>
              </NeonBorder>
            ))}
          </div>
        </GlitchReveal>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerGlow} />
        <div className={styles.footerContent}>
          <div className={styles.footerLogo}>
            <span className={styles.navSlash}>//</span> {meta?.name}
          </div>
          <p className={styles.footerTagline}>{meta?.tagline}</p>
          <div className={styles.footerLinks}>
            {meta?.links?.github && <a href={meta.links.github} target="_blank" rel="noreferrer">GitHub</a>}
            {meta?.links?.linkedin && <a href={meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {meta?.email && <a href={`mailto:${meta.email}`}>Email</a>}
            {meta?.links?.resume && <a href={meta.links.resume} target="_blank" rel="noreferrer" download>Resume</a>}
          </div>
          <p className={styles.footerCopy}>&copy; {new Date().getFullYear()} {meta?.name}</p>
        </div>
      </footer>
    </div>
  );
}
