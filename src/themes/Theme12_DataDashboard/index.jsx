import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className={styles.counter}>
      {prefix}{count}{suffix}
    </span>
  );
}

function MiniBar({ value, max = 100 }) {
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
    <div ref={ref} className={styles.miniBar}>
      <div
        className={styles.miniBarFill}
        style={{ width: visible ? `${(value / max) * 100}%` : '0%' }}
      />
    </div>
  );
}

function DonutChart({ segments, size = 120 }) {
  const total = segments.reduce((a, b) => a + b.value, 0);
  let cumulative = 0;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={styles.donut}>
      {segments.map((seg, i) => {
        const pct = seg.value / total;
        const offset = circumference * (1 - cumulative / total);
        cumulative += seg.value;
        return (
          <circle
            key={i}
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth="10"
            strokeDasharray={`${circumference * pct} ${circumference * (1 - pct)}`}
            strokeDashoffset={offset}
            transform="rotate(-90 60 60)"
            className={styles.donutSegment}
          />
        );
      })}
      <text x="60" y="56" textAnchor="middle" className={styles.donutTotal}>{total}</text>
      <text x="60" y="72" textAnchor="middle" className={styles.donutLabel}>Total</text>
    </svg>
  );
}

function Sparkline({ data, width = 120, height = 32 }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((v, i) =>
    `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * (height - 4) - 2}`
  ).join(' ');

  return (
    <svg width={width} height={height} className={styles.sparkline}>
      <polyline points={points} fill="none" stroke="#E94560" strokeWidth="2" />
    </svg>
  );
}

export default function Theme12_DataDashboard({ data }) {
  const { meta, bio, skills, experience, projects, achievements } = data;

  const totalSkills = (skills?.tier1?.length || 0) + (skills?.tier2?.length || 0) + (skills?.tier3?.length || 0);
  const totalProjects = projects?.length || 0;
  const completedProjects = (projects || []).filter((p) => p.status === 'completed').length;
  const activeProjects = (projects || []).filter((p) => p.status === 'active' || p.status === 'in-progress').length;
  const totalExperience = experience?.length || 0;
  const totalAchievements = achievements?.length || 0;

  const skillSegments = [
    { value: skills?.tier1?.length || 0, color: '#E94560', label: 'Tier 1' },
    { value: skills?.tier2?.length || 0, color: '#4ECDC4', label: 'Tier 2' },
    { value: skills?.tier3?.length || 0, color: '#FFE66D', label: 'Tier 3' },
  ];

  const projectSegments = [
    { value: completedProjects, color: '#4ECDC4', label: 'Completed' },
    { value: activeProjects, color: '#FFE66D', label: 'Active' },
    { value: totalProjects - completedProjects - activeProjects, color: '#E94560', label: 'Other' },
  ];

  const sparkData = (skills?.tier1 || []).map((_, i) => Math.floor(Math.random() * 40 + 60));

  return (
    <div className={styles.dashboard}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <div className={styles.logoIcon}>&#9881;</div>
          <span className={styles.logoText}>PortfolioOS</span>
        </div>
        <nav className={styles.sidebarNav}>
          {[
            { icon: '&#9673;', label: 'Overview', href: '#overview' },
            { icon: '&#9881;', label: 'Skills', href: '#skills' },
            { icon: '&#9776;', label: 'Experience', href: '#experience' },
            { icon: '&#9733;', label: 'Projects', href: '#projects' },
            { icon: '&#9829;', label: 'Achievements', href: '#achievements' },
          ].map((item) => (
            <a key={item.label} href={item.href} className={styles.sidebarLink}>
              <span dangerouslySetInnerHTML={{ __html: item.icon }} />
              {item.label}
            </a>
          ))}
        </nav>
        <div className={styles.sidebarFooter}>
          <a href={`mailto:${meta?.email}`} className={styles.sidebarContactBtn}>
            Contact
          </a>
          {meta?.links?.resume && (
            <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.sidebarContactBtn} download>
              Resume
            </a>
          )}
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* Top bar */}
        <header className={styles.topbar}>
          <div>
            <h1 className={styles.topbarTitle}>Dashboard</h1>
            <p className={styles.topbarSubtitle}>Welcome back, {meta?.name || 'User'}</p>
          </div>
          <div className={styles.topbarRight}>
            <div className={styles.topbarLinks}>
              {meta?.links?.github && (
                <a href={meta.links.github} target="_blank" rel="noreferrer" className={styles.topbarLink}>GitHub</a>
              )}
              {meta?.links?.linkedin && (
                <a href={meta.links.linkedin} target="_blank" rel="noreferrer" className={styles.topbarLink}>LinkedIn</a>
              )}
              {meta?.links?.resume && (
                <a href={meta.links.resume} target="_blank" rel="noreferrer" className={styles.topbarLink} download>Resume</a>
              )}
            </div>
            <div className={styles.avatar}>
              {(meta?.name || 'U').charAt(0)}
            </div>
          </div>
        </header>

        {/* KPI Row */}
        <section id="overview" className={styles.kpiRow}>
          <div className={`${styles.kpiCard} ${styles.kpiAccent}`}>
            <div className={styles.kpiHeader}>
              <span className={styles.kpiLabel}>Total Skills</span>
              <span className={styles.kpiTag}>Tech Stack</span>
            </div>
            <AnimatedCounter end={totalSkills} />
            <Sparkline data={sparkData} />
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <span className={styles.kpiLabel}>Projects</span>
              <span className={styles.kpiTag}>Portfolio</span>
            </div>
            <AnimatedCounter end={totalProjects} />
            <div className={styles.kpiSubStats}>
              <span className={styles.kpiSubStat}>
                <span className={styles.dot} style={{ background: '#4ECDC4' }} />
                {completedProjects} done
              </span>
              <span className={styles.kpiSubStat}>
                <span className={styles.dot} style={{ background: '#FFE66D' }} />
                {activeProjects} active
              </span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <span className={styles.kpiLabel}>Experience</span>
              <span className={styles.kpiTag}>Roles</span>
            </div>
            <AnimatedCounter end={totalExperience} />
            <div className={styles.kpiSubStats}>
              <span className={styles.kpiSubStat}>Positions held</span>
            </div>
          </div>
          <div className={styles.kpiCard}>
            <div className={styles.kpiHeader}>
              <span className={styles.kpiLabel}>Achievements</span>
              <span className={styles.kpiTag}>Awards</span>
            </div>
            <AnimatedCounter end={totalAchievements} />
            <div className={styles.kpiSubStats}>
              <span className={styles.kpiSubStat}>Recognized</span>
            </div>
          </div>
        </section>

        {/* Charts Row */}
        <section className={styles.chartsRow}>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Skill Distribution</h3>
            <div className={styles.chartBody}>
              <DonutChart segments={skillSegments} />
              <div className={styles.chartLegend}>
                {skillSegments.map((seg, i) => (
                  <div key={i} className={styles.legendItem}>
                    <span className={styles.legendDot} style={{ background: seg.color }} />
                    <span>{seg.label}: {seg.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Project Status</h3>
            <div className={styles.chartBody}>
              <DonutChart segments={projectSegments} />
              <div className={styles.chartLegend}>
                {projectSegments.filter(s => s.value > 0).map((seg, i) => (
                  <div key={i} className={styles.legendItem}>
                    <span className={styles.legendDot} style={{ background: seg.color }} />
                    <span>{seg.label}: {seg.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bio Section */}
        <section className={styles.bioSection}>
          <div className={styles.bioCard}>
            <div className={styles.bioHeader}>
              <h2 className={styles.bioName}>{meta?.name}</h2>
              <span className={styles.bioRole}>{meta?.title}</span>
            </div>
            <p className={styles.bioTagline}>{meta?.tagline}</p>
            <p className={styles.bioText}>{bio?.medium || bio?.short}</p>
          </div>
        </section>

        {/* Skills Detail */}
        <section id="skills" className={styles.detailSection}>
          <h2 className={styles.detailTitle}>Technical Proficiency</h2>
          <div className={styles.detailGrid}>
            <div className={styles.detailCard}>
              <h3 className={styles.detailCardTitle}>&#9733; Primary Stack</h3>
              {(skills?.tier1 || []).map((s, i) => (
                <div key={s.name} className={styles.skillRow}>
                  <span className={styles.skillLabel}>{s.name}</span>
                  <MiniBar value={95 - i * 4} />
                </div>
              ))}
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.detailCardTitle}>&#9734; Secondary Stack</h3>
              {(skills?.tier2 || []).map((s, i) => (
                <div key={s.name} className={styles.skillRow}>
                  <span className={styles.skillLabel}>{s.name}</span>
                  <MiniBar value={80 - i * 4} />
                </div>
              ))}
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.detailCardTitle}>&#9830; Tertiary Stack</h3>
              {(skills?.tier3 || []).map((s, i) => (
                <div key={s.name} className={styles.skillRow}>
                  <span className={styles.skillLabel}>{s.name}</span>
                  <MiniBar value={65 - i * 4} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className={styles.detailSection}>
          <h2 className={styles.detailTitle}>Work History</h2>
          <div className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Company</th>
                  <th>Duration</th>
                  <th>Highlights</th>
                </tr>
              </thead>
              <tbody>
                {(experience || []).map((exp, i) => (
                  <tr key={i}>
                    <td className={styles.tableRole}>{exp.role}</td>
                    <td>{exp.company}</td>
                    <td><span className={styles.tableDuration}>{exp.duration}</span></td>
                    <td>
                      <ul className={styles.tableList}>
                        {(exp.highlights || []).slice(0, 2).map((h, j) => (
                          <li key={j}>{h}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className={styles.detailSection}>
          <h2 className={styles.detailTitle}>Project Portfolio</h2>
          <div className={styles.projectGrid}>
            {(projects || []).map((proj, i) => (
              <div key={proj.id || i} className={styles.projectCard}>
                <div className={styles.projectTop}>
                  <span className={styles.projectStatus} data-status={proj.status}>{proj.status}</span>
                  <span className={styles.projectTier}>Tier {proj.tier || 1}</span>
                </div>
                <h3 className={styles.projectName}>{proj.name}</h3>
                <p className={styles.projectDesc}>{proj.description}</p>
                <div className={styles.projectTech}>
                  {(proj.techStack || []).map((t) => (
                    <span key={t} className={styles.projectTag}>{t}</span>
                  ))}
                </div>
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className={styles.projectLink}>
                    View Source &#8594;
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className={styles.detailSection}>
          <h2 className={styles.detailTitle}>Achievements &amp; Awards</h2>
          <div className={styles.achievementsRow}>
            {(achievements || []).map((ach, i) => (
              <div key={i} className={styles.achievementCard}>
                <span className={styles.achievementIcon}>{ach.icon || '&#127942;'}</span>
                <h4 className={styles.achievementTitle}>{ach.title}</h4>
                <p className={styles.achievementDetail}>{ach.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <p>PortfolioOS Dashboard &copy; {new Date().getFullYear()} {meta?.name}</p>
        </footer>
      </main>
    </div>
  );
}
