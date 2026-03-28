import React, { useState, useEffect, useRef } from 'react';
import styles from './styles.module.css';

const NatureOrganic = ({ data }) => {
  const { meta, bio, skills, experience, projects, achievements } = data;
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [activeFilter, setActiveFilter] = useState('all');
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const registerRef = (id) => (el) => {
    sectionRefs.current[id] = el;
  };

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects?.filter((p) => p.tier === activeFilter || p.status === activeFilter);

  return (
    <div className={styles.theme}>
      {/* Organic Background Elements */}
      <div className={styles.bgElements}>
        <div className={`${styles.bgBlob} ${styles.blob1}`} />
        <div className={`${styles.bgBlob} ${styles.blob2}`} />
        <div className={`${styles.bgBlob} ${styles.blob3}`} />
        <div className={styles.bgLeaves}>
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={styles.bgLeaf}
              style={{
                '--leaf-x': `${10 + Math.random() * 80}%`,
                '--leaf-y': `${5 + Math.random() * 90}%`,
                '--leaf-rotate': `${Math.random() * 360}deg`,
                '--leaf-delay': `${i * 0.8}s`,
                '--leaf-size': `${20 + Math.random() * 30}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation - Organic Style */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <a href="#hero" className={styles.navLogo}>
            <span className={styles.navLogoLeaf}>🌿</span>
            <span className={styles.navLogoName}>{meta?.name?.split(' ')[0]}</span>
          </a>
          <div className={styles.navLinks}>
            {['about', 'skills', 'experience', 'projects', 'achievements'].map((section) => (
              <a key={section} href={`#${section}`} className={styles.navLink}>
                {section}
              </a>
            ))}
          </div>
          {meta?.email && (
            <a href={`mailto:${meta.email}`} className={styles.navCTA}>
              Get in Touch
            </a>
          )}
        </div>
      </nav>

      {/* Hero Section - Flowing Organic Layout */}
      <section
        id="hero"
        ref={registerRef('hero')}
        className={`${styles.section} ${styles.hero} ${visibleSections.has('hero') ? styles.visible : ''}`}
      >
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <div className={styles.heroGreeting}>Hello, I'm</div>
            <h1 className={styles.heroName}>{meta?.name}</h1>
            <div className={styles.heroTitleWrap}>
              <span className={styles.heroTitle}>{meta?.title}</span>
              <div className={styles.heroVine} />
            </div>
            <p className={styles.heroTagline}>{meta?.tagline}</p>
            <div className={styles.heroActions}>
              <a href="#projects" className={styles.btnPrimary}>
                <span>Explore My Garden</span>
                <span className={styles.btnIcon}>→</span>
              </a>
              <a href="#about" className={styles.btnSecondary}>
                Learn About Me
              </a>
            </div>
            <div className={styles.heroSocials}>
              {meta?.links?.github && (
                <a href={meta.links.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                  GitHub
                </a>
              )}
              {meta?.links?.linkedin && (
                <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                  LinkedIn
                </a>
              )}
              {meta?.email && (
                <a href={`mailto:${meta.email}`} className={styles.socialLink}>Email</a>
              )}
              {meta?.links?.resume && (
                <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" className={styles.socialLink} download>Resume ↓</a>
              )}
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroCircle1} />
            <div className={styles.heroCircle2} />
            <div className={styles.heroCircle3} />
            <div className={styles.heroCenterBadge}>
              <span className={styles.badgeTop}>Available</span>
              <span className={styles.badgeBottom}>for work</span>
            </div>
          </div>
        </div>
        <div className={styles.heroWave}>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z" fill="var(--sand)" />
          </svg>
        </div>
      </section>

      {/* About Section - Organic Card Flow */}
      <section
        id="about"
        ref={registerRef('about')}
        className={`${styles.section} ${styles.about} ${visibleSections.has('about') ? styles.visible : ''}`}
      >
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLeaf}>🌱</span>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <p className={styles.sectionSubtitle}>A little about my journey</p>
        </div>
        <div className={styles.aboutContainer}>
          <div className={styles.aboutTextCard}>
            <p className={styles.aboutText}>{bio?.medium || bio?.long || bio?.short}</p>
          </div>
          <div className={styles.aboutStatsRow}>
            <div className={styles.aboutStatCard}>
              <span className={styles.statEmoji}>💼</span>
              <span className={styles.statNumber}>{experience?.length || 0}+</span>
              <span className={styles.statLabel}>Years of Experience</span>
            </div>
            <div className={styles.aboutStatCard}>
              <span className={styles.statEmoji}>🌿</span>
              <span className={styles.statNumber}>{projects?.length || 0}</span>
              <span className={styles.statLabel}>Projects Cultivated</span>
            </div>
            <div className={styles.aboutStatCard}>
              <span className={styles.statEmoji}>🏆</span>
              <span className={styles.statNumber}>{achievements?.length || 0}</span>
              <span className={styles.statLabel}>Achievements</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Growing Branches */}
      <section
        id="skills"
        ref={registerRef('skills')}
        className={`${styles.section} ${styles.skills} ${visibleSections.has('skills') ? styles.visible : ''}`}
      >
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLeaf}>🌳</span>
          <h2 className={styles.sectionTitle}>Skills & Expertise</h2>
          <p className={styles.sectionSubtitle}>Rooted in practice, branching into new domains</p>
        </div>
        <div className={styles.skillsContainer}>
          {[
            { key: 'tier1', label: 'Core Roots', sublabel: 'Deeply mastered', data: skills?.tier1, icon: '🪵' },
            { key: 'tier2', label: 'Strong Branches', sublabel: 'Proficient', data: skills?.tier2, icon: '🌿' },
            { key: 'tier3', label: 'New Shoots', sublabel: 'Currently exploring', data: skills?.tier3, icon: '🌱' },
          ].map(({ key, label, sublabel, data: tierData, icon }) => (
            <div key={key} className={`${styles.skillGroup} ${styles[`skill${key}`]}`}>
              <div className={styles.skillGroupHeader}>
                <span className={styles.skillIcon}>{icon}</span>
                <div>
                  <h3 className={styles.skillGroupTitle}>{label}</h3>
                  <span className={styles.skillGroupSub}>{sublabel}</span>
                </div>
              </div>
              <div className={styles.skillLeaves}>
                {tierData?.map((skill, i) => (
                  <span
                    key={i}
                    className={styles.skillLeaf}
                    style={{ '--leaf-delay': `${i * 0.1}s` }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section - Organic Timeline */}
      <section
        id="experience"
        ref={registerRef('experience')}
        className={`${styles.section} ${styles.experience} ${visibleSections.has('experience') ? styles.visible : ''}`}
      >
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLeaf}>🌿</span>
          <h2 className={styles.sectionTitle}>Experience</h2>
          <p className={styles.sectionSubtitle}>The path I've walked</p>
        </div>
        <div className={styles.expContainer}>
          {experience?.map((exp, index) => (
            <div
              key={index}
              className={styles.expCard}
              style={{ '--card-delay': `${index * 0.15}s` }}
            >
              <div className={styles.expBranch}>
                <div className={styles.expNode} />
                {index < experience.length - 1 && <div className={styles.expStem} />}
              </div>
              <div className={styles.expContent}>
                <div className={styles.expHeader}>
                  <h3 className={styles.expRole}>{exp.role}</h3>
                  <span className={styles.expDuration}>{exp.duration}</span>
                </div>
                <p className={styles.expCompany}>{exp.company}</p>
                {exp.highlights && (
                  <ul className={styles.expHighlights}>
                    {exp.highlights.map((h, i) => (
                      <li key={i} className={styles.expHighlight}>{h}</li>
                    ))}
                  </ul>
                )}
                {exp.metrics && (
                  <div className={styles.expMetrics}>
                    {exp.metrics.map((m, i) => (
                      <span key={i} className={styles.expMetric}>{m}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section - Garden Grid */}
      <section
        id="projects"
        ref={registerRef('projects')}
        className={`${styles.section} ${styles.projects} ${visibleSections.has('projects') ? styles.visible : ''}`}
      >
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLeaf}>🌻</span>
          <h2 className={styles.sectionTitle}>Projects</h2>
          <p className={styles.sectionSubtitle}>Things I've cultivated and grown</p>
        </div>
        <div className={styles.projectFilters}>
          {['all', 'active', 'completed', 'in-progress'].map((filter) => (
            <button
              key={filter}
              className={`${styles.filterBtn} ${activeFilter === filter ? styles.filterActive : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter === 'all' ? 'All Projects' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
        <div className={styles.projectsGrid}>
          {filteredProjects?.map((project, index) => (
            <div
              key={project.id || index}
              className={styles.projectCard}
              style={{ '--card-delay': `${index * 0.1}s` }}
            >
              <div className={styles.projectTop}>
                <span className={styles.projectNumber}>#{index + 1}</span>
                {project.status && (
                  <span className={`${styles.projectStatus} ${styles[`status${project.status.replace('-', '')}`]}`}>
                    {project.status}
                  </span>
                )}
              </div>
              <h3 className={styles.projectName}>{project.name}</h3>
              <p className={styles.projectDesc}>{project.description}</p>
              {project.techStack && (
                <div className={styles.projectTags}>
                  {project.techStack.map((tech, i) => (
                    <span key={i} className={styles.projectTag}>{tech}</span>
                  ))}
                </div>
              )}
              <div className={styles.projectFooter}>
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                    View Source →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Section - Blossoms */}
      <section
        id="achievements"
        ref={registerRef('achievements')}
        className={`${styles.section} ${styles.achievements} ${visibleSections.has('achievements') ? styles.visible : ''}`}
      >
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLeaf}>🌸</span>
          <h2 className={styles.sectionTitle}>Achievements</h2>
          <p className={styles.sectionSubtitle}>Blooms along the way</p>
        </div>
        <div className={styles.achievementsContainer}>
          {achievements?.map((achievement, index) => (
            <div
              key={index}
              className={styles.achievementCard}
              style={{ '--card-delay': `${index * 0.12}s` }}
            >
              <div className={styles.achievementBloom}>
                <span className={styles.achievementIcon}>{achievement.icon === 'trophy' ? '🏆' : achievement.icon === 'star' ? '⭐' : '🏅'}</span>
              </div>
              <h3 className={styles.achievementTitle}>{achievement.title}</h3>
              <p className={styles.achievementDetail}>{achievement.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer - Ground / Roots */}
      <footer className={styles.footer}>
        <div className={styles.footerWave}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" fill="var(--bark)" />
          </svg>
        </div>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <span className={styles.footerLeaf}>🌿</span>
              <span className={styles.footerName}>{meta?.name}</span>
              <span className={styles.footerRole}>{meta?.title}</span>
            </div>
            <div className={styles.footerContact}>
              {meta?.email && (
                <a href={`mailto:${meta.email}`} className={styles.footerEmail}>{meta.email}</a>
              )}
              <div className={styles.footerLinks}>
                {meta?.links?.github && (
                  <a href={meta.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                )}
                {meta?.links?.linkedin && (
                  <a href={meta.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                )}
                {meta?.links?.resume && (
                  <a href={meta.links.resume} target="_blank" rel="noopener noreferrer" download>Resume</a>
                )}
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>© 2026 {meta?.name} — Nurtured with care</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default NatureOrganic;
