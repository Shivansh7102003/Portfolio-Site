import React, { useState, useEffect } from 'react';
import styles from './styles.module.css';

const GeometricAbstract = ({ data }) => {
  const { meta, bio, skills, experience, projects, achievements } = data;
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredProject, setHoveredProject] = useState(null);

  const tierColors = {
    tier1: '#FF5252',
    tier2: '#2979FF',
    tier3: '#FFD740',
  };

  const statusLabels = {
    active: 'ACTIVE',
    completed: 'DONE',
    'in-progress': 'WIP',
    archived: 'ARCHIVE',
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll(`.${styles.section}`).forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.theme}>
      {/* Geometric Background Shapes */}
      <div className={styles.bgShapes}>
        <div className={`${styles.bgShape} ${styles.shapeCircle}`} />
        <div className={`${styles.bgShape} ${styles.shapeTriangle}`} />
        <div className={`${styles.bgShape} ${styles.shapeSquare}`} />
        <div className={`${styles.bgShape} ${styles.shapeLine1}`} />
        <div className={`${styles.bgShape} ${styles.shapeLine2}`} />
      </div>

      {/* Navigation - Geometric Style */}
      <nav className={styles.nav}>
        <div className={styles.navLogo}>
          <span className={styles.navLogoSquare} />
          <span className={styles.navLogoText}>{meta?.name?.split(' ').map(n => n[0]).join('')}</span>
        </div>
        <div className={styles.navLinks}>
          {['about', 'skills', 'experience', 'projects', 'achievements'].map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className={`${styles.navLink} ${activeSection === section ? styles.navLinkActive : ''}`}
            >
              {section.toUpperCase()}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section - Asymmetric Geometric Grid */}
      <section id="hero" className={`${styles.section} ${styles.hero}`}>
        <div className={styles.heroGrid}>
          <div className={styles.heroBlockRed}>
            <span className={styles.heroLabel}>PORTFOLIO / 2026</span>
          </div>
          <div className={styles.heroMain}>
            <h1 className={styles.heroName}>{meta?.name}</h1>
            <div className={styles.heroTitle}>
              <span className={styles.heroDash} />
              <span>{meta?.title}</span>
            </div>
            <p className={styles.heroTagline}>{meta?.tagline}</p>
            <div className={styles.heroCTA}>
              <a href="#projects" className={styles.btnPrimary}>VIEW WORK</a>
              <a href="#about" className={styles.btnOutline}>ABOUT ME</a>
              {meta?.links?.resume && (
                <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.btnOutline} download>RESUME ↓</a>
              )}
            </div>
          </div>
          <div className={styles.heroBlockBlue} />
          <div className={styles.heroBlockYellow}>
            <div className={styles.heroLinks}>
              {meta?.links?.github && (
                <a href={meta.links.github} target="_blank" rel="noopener noreferrer" className={styles.heroLink}>
                  GH
                </a>
              )}
              {meta?.links?.linkedin && (
                <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer" className={styles.heroLink}>
                  LI
                </a>
              )}
              {meta?.email && (
                <a href={`mailto:${meta.email}`} className={styles.heroLink}>EM</a>
              )}
              {meta?.links?.resume && (
                <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.heroLink} download>CV</a>
              )}
            </div>
          </div>
        </div>
        <div className={styles.heroScrollIndicator}>
          <span className={styles.scrollLine} />
          <span className={styles.scrollText}>SCROLL</span>
        </div>
      </section>

      {/* About Section - Modular Cards */}
      <section id="about" className={`${styles.section} ${styles.about}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>01</span>
          <h2 className={styles.sectionTitle}>ABOUT</h2>
          <span className={styles.sectionLine} />
        </div>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutCardPrimary}>
            <p className={styles.aboutText}>{bio?.medium || bio?.short}</p>
          </div>
          <div className={styles.aboutCardAccent}>
            <div className={styles.aboutStat}>
              <span className={styles.aboutStatNumber}>{experience?.length || 0}+</span>
              <span className={styles.aboutStatLabel}>ROLES</span>
            </div>
          </div>
          <div className={styles.aboutCardSecondary}>
            <div className={styles.aboutStat}>
              <span className={styles.aboutStatNumber}>{projects?.length || 0}</span>
              <span className={styles.aboutStatLabel}>PROJECTS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Tiered Geometric Display */}
      <section id="skills" className={`${styles.section} ${styles.skills}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>02</span>
          <h2 className={styles.sectionTitle}>SKILLS</h2>
          <span className={styles.sectionLine} />
        </div>
        <div className={styles.skillsGrid}>
          {[
            { key: 'tier1', label: 'PRIMARY', data: skills?.tier1 },
            { key: 'tier2', label: 'SECONDARY', data: skills?.tier2 },
            { key: 'tier3', label: 'EXPLORING', data: skills?.tier3 },
          ].map(({ key, label, data: tierData }) => (
            <div key={key} className={styles.skillTier} style={{ '--tier-color': tierColors[key] }}>
              <div className={styles.skillTierHeader}>
                <span className={styles.skillTierDot} />
                <h3 className={styles.skillTierLabel}>{label}</h3>
              </div>
              <div className={styles.skillItems}>
                {tierData?.map((skill, i) => (
                  <span key={i} className={styles.skillItem}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section - Timeline with Geometric Markers */}
      <section id="experience" className={`${styles.section} ${styles.experience}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>03</span>
          <h2 className={styles.sectionTitle}>EXPERIENCE</h2>
          <span className={styles.sectionLine} />
        </div>
        <div className={styles.timeline}>
          {experience?.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineMarker}>
                <span className={styles.timelineDiamond} />
                {index < experience.length - 1 && <span className={styles.timelineConnector} />}
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <h3 className={styles.timelineRole}>{exp.role}</h3>
                  <span className={styles.timelineDuration}>{exp.duration}</span>
                </div>
                <p className={styles.timelineCompany}>{exp.company}</p>
                {exp.highlights && (
                  <ul className={styles.timelineHighlights}>
                    {exp.highlights.map((h, i) => (
                      <li key={i} className={styles.timelineHighlightItem}>{h}</li>
                    ))}
                  </ul>
                )}
                {exp.metrics && (
                  <div className={styles.timelineMetrics}>
                    {exp.metrics.map((m, i) => (
                      <span key={i} className={styles.timelineMetric}>{m}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section - Bold Geometric Grid */}
      <section id="projects" className={`${styles.section} ${styles.projects}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>04</span>
          <h2 className={styles.sectionTitle}>PROJECTS</h2>
          <span className={styles.sectionLine} />
        </div>
        <div className={styles.projectsGrid}>
          {projects?.map((project, index) => (
            <div
              key={project.id || index}
              className={`${styles.projectCard} ${hoveredProject === index ? styles.projectCardActive : ''}`}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ '--project-index': index }}
            >
              <div className={styles.projectCardHeader}>
                <span className={styles.projectIndex}>{String(index + 1).padStart(2, '0')}</span>
                {project.status && (
                  <span className={styles.projectStatus}>{statusLabels[project.status] || project.status}</span>
                )}
              </div>
              <h3 className={styles.projectName}>{project.name}</h3>
              <p className={styles.projectDesc}>{project.description}</p>
              {project.techStack && (
                <div className={styles.projectTech}>
                  {project.techStack.map((tech, i) => (
                    <span key={i} className={styles.projectTechItem}>{tech}</span>
                  ))}
                </div>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                  VIEW SOURCE →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Section - Geometric Tiles */}
      <section id="achievements" className={`${styles.section} ${styles.achievements}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>05</span>
          <h2 className={styles.sectionTitle}>ACHIEVEMENTS</h2>
          <span className={styles.sectionLine} />
        </div>
        <div className={styles.achievementsGrid}>
          {achievements?.map((achievement, index) => (
            <div
              key={index}
              className={styles.achievementTile}
              style={{ '--tile-color': ['#FF5252', '#2979FF', '#FFD740', '#000000'][index % 4] }}
            >
              <div className={styles.achievementIcon}>{achievement.icon === 'trophy' ? '🏆' : achievement.icon === 'star' ? '⭐' : '🏅'}</div>
              <h3 className={styles.achievementTitle}>{achievement.title}</h3>
              <p className={styles.achievementDetail}>{achievement.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer - Geometric Strip */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerBlocks}>
            <span className={styles.footerBlock} style={{ background: '#FF5252' }} />
            <span className={styles.footerBlock} style={{ background: '#2979FF' }} />
            <span className={styles.footerBlock} style={{ background: '#FFD740' }} />
            <span className={styles.footerBlock} style={{ background: '#000000' }} />
          </div>
        </div>
        <div className={styles.footerContent}>
          <div className={styles.footerLeft}>
            <span className={styles.footerName}>{meta?.name}</span>
            <span className={styles.footerRole}>{meta?.title}</span>
          </div>
          <div className={styles.footerRight}>
            {meta?.email && <a href={`mailto:${meta.email}`}>{meta.email}</a>}
            {meta?.links?.resume && (
              <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" download>Download Resume</a>
            )}
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 — BUILT WITH GEOMETRIC PRECISION</span>
        </div>
      </footer>
    </div>
  );
};

export default GeometricAbstract;
