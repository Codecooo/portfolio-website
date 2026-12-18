import React from 'react';
import { createRoot } from 'react-dom/client';
import portfolio from './data/portfolio.json';
import './styles.css';

const safeUrl = (url = '') => /^(https?:\/\/|mailto:|\/)/i.test(url);

function ExternalLink({ href, children, className = '' }) {
  if (!href || !safeUrl(href)) return null;
  const external = /^https?:\/\//i.test(href);
  return (
    <a className={className} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

function SectionTitle({ eyebrow, title, count }) {
  return (
    <div className="section-title">
      <div>
        <p className="section-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {count !== undefined && <span className="section-count">{String(count).padStart(2, '0')}</span>}
    </div>
  );
}

function Project({ project, index }) {
  return (
    <article className="project-row">
      <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
      <div className="project-main">
        <div className="project-heading">
          <div>
            {project.kind && <p className="project-kind">{project.kind}</p>}
            <h3>{project.title}</h3>
          </div>
          {project.status && <span className="project-status">{project.status}</span>}
        </div>
        {project.description && <p className="project-description">{project.description}</p>}
        {project.highlights?.length > 0 && (
          <ul className="project-highlights">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        )}
        {project.stack?.length > 0 && (
          <div className="project-stack" aria-label="Technologies used">
            {project.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
        )}
        {project.links?.some((link) => link.url && safeUrl(link.url)) && (
          <div className="project-links">
            {project.links.filter((link) => link.url && safeUrl(link.url)).map((link) => (
              <ExternalLink key={`${project.title}-${link.label}`} href={link.url}>{link.label || 'View project'}</ExternalLink>
            ))}
          </div>
        )}
      </div>
      {project.cover && safeUrl(project.cover) && (
        <img className="project-cover" src={project.cover} alt={`${project.title} screenshot`} loading="lazy" />
      )}
    </article>
  );
}

function App() {
  const { profile, projects = [], achievements = [], experience = [] } = portfolio;
  const displayName = profile.name || 'Your Name';
  const emailHref = profile.email ? `mailto:${profile.email}` : '';
  const socials = (profile.socials || []).filter((item) => item.url && safeUrl(item.url));

  return (
    <div className="page-shell" id="top">
      <header className="site-header">
        <a className="site-name" href="#top">{displayName}</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#profile">Profile</a>
        </nav>
        {emailHref ? <ExternalLink className="header-contact" href={emailHref}>Contact</ExternalLink> : null}
      </header>

      <main>
        <section className="intro" aria-labelledby="intro-title">
          {profile.avatar && safeUrl(profile.avatar) && (
            <img className="profile-avatar" src={profile.avatar} alt={displayName} />
          )}
          <div className="intro-copy">
            {profile.eyebrow && <p className="eyebrow">{profile.eyebrow}</p>}
            <h1 id="intro-title">{profile.headline}</h1>
            {profile.intro && <p className="intro-description">{profile.intro}</p>}
            <div className="intro-meta">
              {profile.location && <span>{profile.location}</span>}
              {profile.availability && <span>{profile.availability}</span>}
              {profile.resumeUrl && <ExternalLink href={profile.resumeUrl}>Résumé</ExternalLink>}
              {socials.map((item) => <ExternalLink key={item.label} href={item.url}>{item.label}</ExternalLink>)}
            </div>
          </div>
        </section>

        <section className="content-section" id="projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Projects" count={projects.length} />
          {projects.length ? (
            <div className="project-list">
              {projects.map((project, index) => <Project key={`${project.title}-${index}`} project={project} index={index} />)}
            </div>
          ) : <p className="empty-message">No projects added yet. Add projects in <code>src/data/portfolio.json</code>.</p>}
        </section>

        <section className="content-section" id="achievements">
          <SectionTitle eyebrow="RECOGNITION & PROGRESS" title="Achievements" count={achievements.length} />
          {achievements.length ? (
            <div className="achievement-list">
              {achievements.map((item, index) => (
                <article className="achievement-row" key={`${item.title}-${index}`}>
                  <span className="achievement-date">{item.date || '—'}</span>
                  <div className="achievement-main">
                    <h3>{item.title}</h3>
                    {item.issuer && <p className="achievement-issuer">{item.issuer}</p>}
                    {item.description && <p className="achievement-description">{item.description}</p>}
                  </div>
                  <ExternalLink className="achievement-link" href={item.url}>Details</ExternalLink>
                </article>
              ))}
            </div>
          ) : <p className="empty-message">No achievements listed yet. Add certifications, awards, publications, or milestones in <code>src/data/portfolio.json</code>.</p>}
        </section>

        <section className="content-section profile-section" id="profile">
          <SectionTitle eyebrow="BACKGROUND" title="Profile" />
          <div className="profile-layout">
            <div>
              {profile.about && <p className="profile-about">{profile.about}</p>}
              {profile.skills?.length > 0 && (
                <div className="skills-block">
                  <h3>Skills & tools</h3>
                  <p>{profile.skills.join(' · ')}</p>
                </div>
              )}
            </div>
            <div className="experience-block">
              <h3>Experience</h3>
              {experience.length ? experience.map((item, index) => (
                <article className="experience-row" key={`${item.organization}-${index}`}>
                  <div className="experience-heading">
                    <h4>{item.role}</h4>
                    <span>{item.period}</span>
                  </div>
                  <p className="experience-org">{item.organization}</p>
                  {item.description && <p className="experience-description">{item.description}</p>}
                </article>
              )) : <p className="empty-message">No experience added yet.</p>}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {displayName}</span>
        <div>
          {emailHref && <ExternalLink href={emailHref}>Email</ExternalLink>}
          {socials.map((item) => <ExternalLink key={`footer-${item.label}`} href={item.url}>{item.label}</ExternalLink>)}
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
