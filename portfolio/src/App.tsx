import React, { useEffect, useMemo, useState } from 'react';
import { ProjectIllustration } from '@components/illustrations/ProjectIllustration';
import { achievements } from '@data/achievements';
import { interestDomains } from '@data/interests';
import { profile } from '@data/profile';
import { additionalProjects, selectedProjects, type SelectedProject } from '@data/projects';
import { getTheme, type ThemeMode } from '@design/themes';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('portfolio-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App(): React.JSX.Element {
  const [mode, setMode] = useState<ThemeMode>(getInitialTheme);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<SelectedProject | null>(null);

  const theme = useMemo(() => getTheme(mode), [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    window.localStorage.setItem('portfolio-theme', mode);
  }, [mode]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(selectedProjects.map((p) => p.category))],
    [],
  );

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? selectedProjects
        : selectedProjects.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  return (
    <div>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>{profile.name}</span>
          </div>
          <nav className="nav-links" aria-label="Primary sections">
            <a href="#work">Selected Work</a>
            <a href="#recognition">Recognition</a>
            <a href="#interests">Interests</a>
            <a href="#academic">Academic</a>
            <a href="#contact">Contact</a>
          </nav>
          <button
            type="button"
            className="theme-btn"
            onClick={() => setMode((prev) => (prev === 'light' ? 'dark' : 'light'))}
            aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} theme`}
          >
            {mode === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </header>

      <main className="container">
        <section className="hero-card" aria-labelledby="hero-heading">
          <div>
            <p className="eyebrow">{`${profile.domainLabel} · ${profile.institution}`}</p>
            <h1 id="hero-heading" className="hero-title">
              {profile.name}
            </h1>
            <p className="hero-subtitle">{profile.coreIdentity}</p>
            <div className="meta-row">
              <span className="meta-chip">{profile.degree}</span>
              <span className="meta-chip accent">{profile.organization}</span>
              <span className="meta-chip">{profile.location}</span>
            </div>
          </div>
          <div aria-hidden="true">
            <svg viewBox="0 0 320 200" width="100%" role="presentation">
              <rect
                x={0.5}
                y={0.5}
                width={319}
                height={199}
                rx={10}
                fill={theme.colors.secondarySurface}
                stroke={theme.colors.borderSubtle}
              />
              <circle cx={160} cy={100} r={46} fill="none" stroke={theme.colors.border} strokeDasharray="3 4" />
              <circle cx={160} cy={100} r={80} fill="none" stroke={theme.colors.borderSubtle} />
              <path
                d="M 86 52 L 160 36 L 236 68 L 240 138 L 194 170 L 116 164 L 72 120 Z"
                fill="none"
                stroke={theme.colors.border}
                strokeWidth={1.3}
              />
              <path
                d="M 86 52 L 160 36 L 160 100 L 240 138"
                fill="none"
                stroke={theme.colors.primaryAccent}
                strokeWidth={2}
              />
              <line x1={160} y1={100} x2={236} y2={68} stroke={theme.colors.achievementAccent} strokeWidth={1.4} strokeDasharray="3 3" />
              {[
                [86, 52, false],
                [160, 36, true],
                [236, 68, false],
                [72, 120, false],
                [116, 164, false],
                [194, 170, false],
                [240, 138, true],
              ].map(([nx, ny, hi], idx) => (
                <circle
                  key={idx}
                  cx={nx as number}
                  cy={ny as number}
                  r={5.5}
                  fill={theme.colors.primarySurface}
                  stroke={hi ? theme.colors.primaryAccent : theme.colors.secondaryText}
                  strokeWidth={1.7}
                />
              ))}
              <circle cx={160} cy={100} r={10} fill={theme.colors.primaryAccent} />
            </svg>
          </div>
        </section>

        <div className="bio-stack">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <section id="work" className="section">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-num">01</span>
              <h2 className="section-title">Selected Work</h2>
            </div>
            <p className="section-sub">Systems, empirical studies, and intelligent architectures</p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-top">
                  <span>
                    <span className="project-id">{project.id}</span> · {project.category}
                  </span>
                  <span>{project.year ?? project.affiliation}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>

                <div className="illustration-box">
                  <svg viewBox="0 0 378 106" role="img" aria-label={`${project.title} conceptual diagram`}>
                    <ProjectIllustration
                      kind={project.illustration}
                      theme={theme}
                      x={0}
                      y={0}
                      width={378}
                      height={106}
                      metric={project.metric}
                    />
                  </svg>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="tag-list">
                  {project.concepts.map((concept) => (
                    <span key={concept} className="tag">
                      {concept}
                    </span>
                  ))}
                </div>

                <div className="project-foot">
                  <span
                    className={`recognition-text ${
                      project.recognition?.tier === 'runner-up' ? 'runner-up' : ''
                    }`}
                  >
                    {project.recognition?.label ?? project.metric?.context ?? project.affiliation ?? ''}
                  </span>
                  <div className="card-actions">
                    <button
                      type="button"
                      className="detail-btn"
                      onClick={() => setActiveProject(project)}
                    >
                      Details
                    </button>
                    {project.repoUrl ? (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer">
                        Repository ↗
                      </a>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>Private repo</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="recognition" className="section">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-num">02</span>
              <h2 className="section-title">Competition Recognition</h2>
            </div>
            <p className="section-sub">Hackathon and national AI distinctions</p>
          </div>

          <div className="grid-2">
            {achievements.map((item) => (
              <article
                key={item.id}
                className={`card-surface ${item.tier === 'runner-up' ? 'runner-up' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: item.tier === 'runner-up' ? 'var(--achievement)' : 'var(--accent)', fontWeight: 600 }}>
                    {item.year}
                  </span>
                  <span className={`distinction-pill ${item.tier === 'runner-up' ? 'runner-up' : ''}`}>
                    {item.distinction}
                  </span>
                </div>
                <h3 style={{ margin: '0 0 6px', fontSize: 16 }}>{item.competition}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-2)' }}>
                  {item.project}
                  {item.note ? ` · ${item.note}` : ''}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="interests" className="section">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-num">03</span>
              <h2 className="section-title">Areas of Interest</h2>
            </div>
            <p className="section-sub">Core intellectual domains and foundations</p>
          </div>

          <div className="grid-3">
            {interestDomains.map((domain) => (
              <article key={domain.id} className="card-surface">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', fontWeight: 600, marginBottom: 6 }}>
                  {`DOMAIN ${domain.code}`}
                </div>
                <h3 style={{ margin: '0 0 4px', fontSize: 16 }}>{domain.title}</h3>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-muted)' }}>{domain.subtitle}</p>
                <ul className="topic-list">
                  {domain.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="academic" className="section">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-num">04</span>
              <h2 className="section-title">Academic Background &amp; Additional Work</h2>
            </div>
            <p className="section-sub">Institution, coursework, and archive</p>
          </div>

          <div className="grid-2" style={{ marginBottom: 20 }}>
            <article className="card-surface">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent)', marginBottom: 8 }}>
                <span>ACADEMIC DEGREE</span>
                <span style={{ color: 'var(--text-2)' }}>{profile.academic.period}</span>
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: 17 }}>{profile.academic.institution}</h3>
              <p style={{ margin: '0 0 10px', color: 'var(--accent)', fontWeight: 500 }}>{profile.academic.degree}</p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-2)' }}>
                {profile.academic.faculty} · {profile.academic.department}
              </p>
            </article>

            <article className="card-surface">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent)', marginBottom: 8 }}>
                ORGANIZATION &amp; CONTINUING STUDY
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: 17 }}>{profile.organization}</h3>
              <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--text-2)' }}>
                Applied Artificial Intelligence · {profile.location}
              </p>
              <ul className="topic-list">
                {profile.academic.selectedLearning.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="grid-2">
            {additionalProjects.map((item) => (
              <article key={item.id} className="card-surface">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, marginBottom: 6 }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    {item.id} · {item.domain}
                  </span>
                  {item.repoUrl ? (
                    <a href={item.repoUrl} target="_blank" rel="noreferrer">
                      Repository ↗
                    </a>
                  ) : (
                    <span style={{ color: 'var(--text-muted)' }}>Private repo</span>
                  )}
                </div>
                <h3 style={{ margin: '0 0 4px', fontSize: 15.5 }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-2)' }}>{item.focus}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-num">05</span>
              <h2 className="section-title">Contact &amp; Profiles</h2>
            </div>
            <p className="section-sub">Verified external channels</p>
          </div>

          <div className="grid-4">
            {profile.contacts.map((contact) => (
              <a
                key={contact.id}
                className="contact-card"
                href={contact.href}
                target={contact.id === 'email' ? undefined : '_blank'}
                rel={contact.id === 'email' ? undefined : 'noreferrer'}
              >
                <strong>{contact.label} ↗</strong>
                <span className="contact-handle">{contact.handle}</span>
              </a>
            ))}
          </div>
        </section>

        <footer className="site-footer">
          <p className="principle">“{profile.principle}”</p>
          <p className="colophon">
            {profile.name} · {profile.institution} · {profile.organization}
          </p>
        </footer>
      </main>

      {activeProject ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>
                {activeProject.id} · {activeProject.category}
              </span>
              <button type="button" className="detail-btn" onClick={() => setActiveProject(null)}>
                Close (Esc)
              </button>
            </div>
            <h2 id="modal-project-title" style={{ margin: '0 0 12px', fontSize: 22 }}>
              {activeProject.title}
            </h2>
            <div className="illustration-box" style={{ marginBottom: 16 }}>
              <svg viewBox="0 0 378 106" role="img" aria-label={`${activeProject.title} conceptual diagram`}>
                <ProjectIllustration
                  kind={activeProject.illustration}
                  theme={theme}
                  x={0}
                  y={0}
                  width={378}
                  height={106}
                  metric={activeProject.metric}
                />
              </svg>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 15 }}>{activeProject.description}</p>
            <p style={{ margin: '0 0 16px', fontSize: 14, color: 'var(--text-2)' }}>
              {activeProject.architectureNotes}
            </p>
            {activeProject.metric ? (
              <div className="card-surface" style={{ marginBottom: 16, padding: 14 }}>
                <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 18 }}>
                  {activeProject.metric.value}
                </strong>{' '}
                <span>{activeProject.metric.label}</span>
                {activeProject.metric.context ? (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                    {activeProject.metric.context}
                  </div>
                ) : null}
              </div>
            ) : null}
            <div className="tag-list" style={{ marginBottom: 18 }}>
              {activeProject.concepts.map((concept) => (
                <span key={concept} className="tag">
                  {concept}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-2)' }}>
                {activeProject.recognition?.label ?? activeProject.affiliation ?? activeProject.year ?? ''}
              </span>
              {activeProject.repoUrl ? (
                <a href={activeProject.repoUrl} target="_blank" rel="noreferrer">
                  Open repository ↗
                </a>
              ) : (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                  Private repository
                </span>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
