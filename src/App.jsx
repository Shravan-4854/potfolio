import { useEffect } from 'react'
import { profile, featured, projects, aiProjects, cubeFaces, skills, education, certifications } from './data.js'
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
          <a className="brand" href="#top">{profile.name}</a>
          <nav aria-label="Main">
            <ul>
              <li><a href="#projects">Projects</a></li>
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
          <p className="muted">{profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <p className="intro">{profile.intro}</p>
          <p className="actions">
            <a className="btn" href="#projects">View Projects</a>
            <a className="btn secondary" href={profile.resume} download>Download Resume</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          </div>
          <div className="cube-wrap" aria-hidden="true">
            <div className="cube">
              {cubeFaces.map((name, i) => (
                <div className={`face f${i + 1}`} key={name}>
                  <Icon name={name} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
          </div>
        </section>

        <section className="wrap section" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>

          <article className="card featured reveal">
            <p className="label">Featured project</p>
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
          <h2 id="skills-title">Skills</h2>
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
          <h2 id="education-title">Education and certifications</h2>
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
          <h2 id="contact-title">Contact</h2>
          <p>I'm looking for entry-level Software Developer, Java Developer, and Backend Developer roles.</p>
          <ul className="plain contact-list reveal">
            <li>Email: <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li>GitHub: <a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github}</a></li>
            <li>LinkedIn: <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a></li>
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">{profile.name}, {profile.location}</div>
      </footer>
    </>
  )
}
