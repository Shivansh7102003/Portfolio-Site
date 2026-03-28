import React, { useState } from 'react';
import styles from './styles.module.css';

const NAV_SECTIONS = ['about', 'skills', 'experience', 'projects', 'achievements'];

export default function Theme08_RetroPixel({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;
  const [activeNav, setActiveNav] = useState(null);

  const scrollTo = (id) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles.root}>
      {/* Scanline overlay */}
      <div className={styles.scanlines} />

      {/* Fixed nav bar */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.navLogo}>&#9608;&#9608;</span>
          <div className={styles.navButtons}>
            {NAV_SECTIONS.map((s) => (
              <button
                key={s}
                className={`${styles.navBtn} ${activeNav === s ? styles.navBtnActive : ''}`}
                onClick={() => scrollTo(s)}
              >
                {s.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroAvatar}>
            <div className={styles.pixelAvatar}>
              {meta.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
          <div className={styles.heroStats}>
            <p className={styles.heroLabel}>// PLAYER_NAME</p>
            <h1 className={styles.heroName}>{meta.name}</h1>
            <p className={styles.heroClass}>{meta.title}</p>
            <p className={styles.heroTagline}>{meta.tagline}</p>
            <div className={styles.heroBar}>
              <span className={styles.barLabel}>HP</span>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: '92%' }} />
              </div>
              <span className={styles.barValue}>92/100</span>
            </div>
            <div className={styles.heroBar}>
              <span className={styles.barLabel}>XP</span>
              <div className={styles.barTrack}>
                <div className={`${styles.barFill} ${styles.barFillGreen}`} style={{ width: '78%' }} />
              </div>
              <span className={styles.barValue}>7800</span>
            </div>
            <div className={styles.heroLinks}>
              <a href={`mailto:${meta.email}`} className={styles.pixelBtn}>EMAIL</a>
              <a href={meta.links.github} target="_blank" rel="noreferrer" className={styles.pixelBtn}>GITHUB</a>
              <a href={meta.links.linkedin} target="_blank" rel="noreferrer" className={styles.pixelBtn}>LINKEDIN</a>
              {meta.links.resume && (
                <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.pixelBtn} download>RESUME</a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>&#9654;</span>
            <h2 className={styles.sectionTitle}>ABOUT</h2>
            <div className={styles.sectionLine} />
          </div>
          <div className={styles.dialogueBox}>
            <div className={styles.dialogueArrow} />
            <p>{bio.medium}</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>&#9733;</span>
            <h2 className={styles.sectionTitle}>SKILL TREE</h2>
            <div className={styles.sectionLine} />
          </div>
          <div className={styles.skillTiers}>
            <div className={styles.skillTier}>
              <h3 className={styles.tierLabel}>TIER 1 — MASTERED</h3>
              <div className={styles.skillSlots}>
                {skills.tier1.map((s, i) => (
                  <div key={i} className={`${styles.skillSlot} ${styles.skillSlotFilled}`}>
                    <span className={styles.skillLevel}>MAX</span>
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.skillTier}>
              <h3 className={styles.tierLabel}>TIER 2 — PROFICIENT</h3>
              <div className={styles.skillSlots}>
                {skills.tier2.map((s, i) => (
                  <div key={i} className={styles.skillSlot}>
                    <span className={styles.skillLevel}>LVL 3</span>
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.skillTier}>
              <h3 className={styles.tierLabel}>TIER 3 — LEARNING</h3>
              <div className={styles.skillSlots}>
                {skills.tier3.map((s, i) => (
                  <div key={i} className={`${styles.skillSlot} ${styles.skillSlotNew}`}>
                    <span className={styles.skillLevel}>LVL 1</span>
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>&#9829;</span>
            <h2 className={styles.sectionTitle}>QUEST LOG</h2>
            <div className={styles.sectionLine} />
          </div>
          <div className={styles.questLog}>
            {experience.map((exp, idx) => (
              <div key={idx} className={styles.questEntry}>
                <div className={styles.questMarker}>&#9632;</div>
                <div className={styles.questInfo}>
                  <div className={styles.questHeader}>
                    <h3>{exp.role}</h3>
                    <span className={styles.questDuration}>{exp.duration}</span>
                  </div>
                  <p className={styles.questCompany}>{exp.company}</p>
                  {exp.highlights.length > 0 && (
                    <ul className={styles.questList}>
                      {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  )}
                  {exp.metrics.length > 0 && (
                    <div className={styles.questRewards}>
                      <span className={styles.rewardsLabel}>REWARDS:</span>
                      {exp.metrics.map((m, i) => (
                        <span key={i} className={styles.rewardItem}>+{m}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>&#9876;</span>
            <h2 className={styles.sectionTitle}>INVENTORY</h2>
            <div className={styles.sectionLine} />
          </div>
          <div className={styles.projectGrid}>
            {projects.map((proj) => (
              <div key={proj.id} className={styles.projectItem}>
                <div className={styles.projectRarity}>
                  <span className={`${styles.rarityBadge} ${
                    proj.tier === 'flagship' ? styles.rarityLegendary :
                    proj.tier === 'major' ? styles.rarityRare : styles.rarityCommon
                  }`}>
                    {proj.tier === 'flagship' ? '★ LEGENDARY' : proj.tier === 'major' ? '◆ RARE' : '○ COMMON'}
                  </span>
                  <span className={styles.projectStatusBadge}>
                    {proj.status === 'completed' ? '✓ DONE' : '⏳ WIP'}
                  </span>
                </div>
                <h3>{proj.name}</h3>
                <p>{proj.description}</p>
                <div className={styles.projectTags}>
                  {proj.techStack.map((t, i) => (
                    <span key={i} className={styles.techTag}>{t}</span>
                  ))}
                </div>
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className={styles.pixelBtnSm}>
                    &#9654; INSPECT
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>&#10029;</span>
            <h2 className={styles.sectionTitle}>ACHIEVEMENTS</h2>
            <div className={styles.sectionLine} />
          </div>
          <div className={styles.achieveRow}>
            {achievements.map((a, idx) => (
              <div key={idx} className={styles.achieveItem}>
                <div className={styles.achieveBadge}>{a.icon === 'trophy' ? '🏆' : '📄'}</div>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.footerName}>{meta.name} — LVL 99 DEVELOPER</p>
          <p className={styles.footerEmail}>{meta.email}</p>
          {meta.links.resume && (
            <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.pixelBtn} download>DOWNLOAD RESUME</a>
          )}
          <p className={styles.footerCredit}>PRESS START TO CONTINUE_</p>
        </div>
      </footer>
    </div>
  );
}
