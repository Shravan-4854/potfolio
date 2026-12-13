import { useEffect } from 'react'
import { profile, featured, projects, aiProjects, skills, education, certifications } from './data.js'
import icons from './icons.js'

// A list of steps drawn with arrows between them (used for architecture and project flows).
function Flow({ steps, label }) {
  return (
    <ol className="flow" aria-label={label}>
      {steps.map((step, i) => (
        <li key={step} style={{ '--i': i }}>{step}</li>
      ))}
    </ol>
  )
}

// Brand logo for a skill name, if src/icons.js has one. Very dark logos use the text color so they stay visible.
function Icon({ name }) {
  const icon = icons[name]
  if (!icon) return null
  const [r, g, b] = [0, 2, 4].map((n) => parseInt(icon.hex.slice(n, n + 2), 16))
  const tooDark = (r * 299 + g * 587 + b * 114) / 1000 < 80
  return (
    <svg className="logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill={tooDark ? 'currentColor' : `#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  )
}

function Tags({ items, label }) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((item) => (
        <li key={item}><Icon name={item} />{item}</li>
      ))}
    </ul>
  )
}

// Renders buttons only when a project has real links in data.js.
function Links({ links }) {
  if (!links || links.length === 0) return null
  return (
    <p className="actions">
      {links.map((link) => (
        <a key={link.url} className="btn secondary" href={link.url} target="_blank" rel="noopener noreferrer">
          {link.label}
        </a>
      ))}
    </p>
  )
}

export default function App() {
  const resumeUrl = `${import.meta.env.BASE_URL}${profile.resume}`

  // Fade sections in as they scroll into view (CSS ignores this when reduced motion is on).
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap bar">
          <a className="brand" href="#top"><span className="brand-mark">SK</span>{profile.name}</a>
          <nav aria-label="Main">
            <ul>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#resume">Resume</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero-band" id="top">
          <div className="wrap hero">
            <div className="hero-copy">
              <p className="eyebrow"><span className="status-dot" /> Open to entry-level opportunities</p>
              <p className="muted location">{profile.location}</p>
              <h1>{profile.name}</h1>
              <p className="headline">{profile.headline}</p>
              <p className="intro">{profile.intro}</p>
              <div className="actions hero-actions">
                <a className="btn" href="#projects">Explore my work <span aria-hidden="true">→</span></a>
                <a className="btn secondary" href="#resume">View resume</a>
              </div>
              <div className="social-links" aria-label="Social profiles">
                <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
                <a href={`mailto:${profile.email}`}>Email <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <aside className="hero-panel" aria-label="Professional focus">
              <div className="tech-visual" aria-hidden="true">
                <div className="tech-orbit-ring" />
                <div className="tech-orbit-core"><span>AI</span><small>× API</small></div>
                {['Java', 'Spring Boot', 'Python', 'PostgreSQL'].map((name, i) => (
                  <div className={`orbit-node orbit-node-${i + 1}`} key={name}><Icon name={name} /></div>
                ))}
              </div>
              <p className="orbit-caption" aria-hidden="true">Ideas into intelligent software</p>
              <p className="panel-kicker">What I do</p>
              <h2>Building dependable backend experiences.</h2>
              <p>From API design to data storage, I enjoy turning practical problems into clear, maintainable software.</p>
              <div className="focus-list">
                <div><span className="focus-number">01</span><span>Java &amp; Spring Boot</span></div>
                <div><span className="focus-number">02</span><span>REST APIs &amp; security</span></div>
                <div><span className="focus-number">03</span><span>PostgreSQL &amp; data</span></div>
              </div>
            </aside>
          </div>
        </section>

        <section className="wrap section" id="resume" aria-labelledby="resume-title">
          <div className="section-heading">
            <div><p className="section-kicker">Experience at a glance</p><h2 id="resume-title">Resume</h2></div>
            <p className="section-note">Preview the one-page resume here or open and save the PDF.</p>
          </div>
          <article className="resume-card reveal">
            <div className="resume-info">
              <p className="label"><span className="featured-dot" /> PDF · One page</p>
              <h3>Shravan Kalel</h3>
              <p className="resume-role">Java &amp; Backend Developer</p>
              <p className="muted">Education, backend projects, technical skills, and contact information in one concise document.</p>
              <div className="actions resume-actions">
                <a className="btn" href={resumeUrl} target="_blank" rel="noopener noreferrer">Open full preview <span aria-hidden="true">↗</span></a>
                <a className="btn secondary" href={resumeUrl} download>Download PDF <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="resume-preview">
              <iframe title="Resume preview for Shravan Kalel" src={resumeUrl} loading="lazy" />
            </div>
          </article>
        </section>

        <section className="wrap section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div><p className="section-kicker">Selected work</p><h2 id="projects-title">Projects</h2></div>
            <p className="section-note">A selection of backend, AI, and automation projects.</p>
          </div>

          <article className="card featured reveal">
            <p className="label"><span className="featured-dot" /> Featured project</p>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <ul className="supports" aria-label="What it supports">
              {featured.supports.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="decision">
              <h4>{featured.decisionTitle}</h4>
              <p>{featured.decision}</p>
            </div>
            <figure>
              <figcaption>{featured.diagramLabel}</figcaption>
              <Flow steps={featured.diagram} label={featured.diagramLabel} />
            </figure>
            <p>{featured.performance}</p>
            <Tags items={featured.stack} label="Stack" />
            <Links links={featured.links} />
          </article>

          <div className="grid">
            {projects.map((p) => (
              <article className="card reveal" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <p className="muted"><strong>Technical detail:</strong> {p.detail}</p>
                <Flow steps={p.flow} label={p.flowLabel} />
                <Tags items={p.stack} label="Stack" />
                <Links links={p.links} />
              </article>
            ))}
          </div>

          <h3 className="sub">More AI projects</h3>
          <div className="grid">
            {aiProjects.map((p) => (
              <article className="card reveal" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <p className="muted"><strong>Technical detail:</strong> {p.detail}</p>
                <Tags items={p.stack} label="Stack" />
                <Links links={p.published ? [{ label: 'View code', url: `${profile.github}/${p.repo}` }] : []} />
              </article>
            ))}
          </div>
          <p className="actions more">
            <a className="btn secondary" href={profile.github} target="_blank" rel="noopener noreferrer">See all my code on GitHub</a>
          </p>
        </section>

        <section className="wrap section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <div><p className="section-kicker">My toolkit</p><h2 id="skills-title">Skills</h2></div>
            <p className="section-note">Tools and fundamentals I use to build reliable software.</p>
          </div>
          <div className="skill-groups">
            {skills.map((g) => (
              <div className="reveal" key={g.group}>
                <h3>{g.group}</h3>
                <Tags items={g.items} label={g.group} />
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section" id="education" aria-labelledby="education-title">
          <div className="section-heading">
            <div><p className="section-kicker">Background</p><h2 id="education-title">Education &amp; certifications</h2></div>
          </div>
          <div className="two reveal">
            <div>
              <h3>Education</h3>
              <ul className="plain">
                {education.map((e) => (
                  <li key={e.title}>
                    <strong>{e.title}</strong><br />
                    {e.place}<br />
                    <span className="muted">{e.years}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Certifications</h3>
              <ul className="plain">
                {certifications.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap section" id="contact" aria-labelledby="contact-title">
          <div className="contact-card reveal">
            <div>
              <p className="section-kicker">Have a role or project in mind?</p>
              <h2 id="contact-title">Let’s connect.</h2>
              <p>I'm looking for entry-level Software Developer, Java Developer, and Backend Developer roles.</p>
            </div>
          <ul className="plain contact-list reveal">
            <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noopener noreferrer">View GitHub profile <span aria-hidden="true">↗</span></a></li>
            <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a></li>
          </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-content">
          <span>{profile.name}</span><span>{profile.location}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
