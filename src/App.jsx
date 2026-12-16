import { useState } from 'react';
import {
  EnvelopeSimple,
  LinkedinLogo,
  GithubLogo,
  DownloadSimple,
  ArrowUpRight,
  Copy,
  Check,
  LockSimple,
} from '@phosphor-icons/react';
import {
  EMAIL,
  RESUME,
  LINKS,
  results,
  openTo,
  roles,
  apps,
  aiPractice,
  projects,
  skills,
} from './content.js';

const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent('Opportunity for Joaquin')}`;

function Grommets() {
  return (
    <>
      <span className="grommet tl" aria-hidden="true" />
      <span className="grommet tr" aria-hidden="true" />
      <span className="grommet bl" aria-hidden="true" />
      <span className="grommet br" aria-hidden="true" />
    </>
  );
}

function Starburst({ figure, label, index }) {
  return (
    <li className="burst" style={{ '--i': index }}>
      <svg className="burst-shape" viewBox="0 0 200 200" aria-hidden="true">
        <polygon points={starPoints(100, 100, 98, 82, 20)} />
      </svg>
      <span className="burst-figure">{figure}</span>
      <span className="burst-label">{label}</span>
    </li>
  );
}

function starPoints(cx, cy, outer, inner, spikes) {
  const pts = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function EmailTag({ children = 'Email me' }) {
  return (
    <a className="tag" href={mailto}>
      <span className="tag-hole" aria-hidden="true" />
      <EnvelopeSimple size={22} weight="bold" aria-hidden="true" />
      {children}
    </a>
  );
}

function CopyEmail() {
  const [state, setState] = useState('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState('copied');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 2200);
  }
  return (
    <button type="button" className="copy" onClick={copy}>
      {state === 'copied' ? <Check size={18} weight="bold" aria-hidden="true" /> : <Copy size={18} weight="bold" aria-hidden="true" />}
      <span aria-live="polite">
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed, select the address instead' : 'Copy address'}
      </span>
    </button>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <a className="mark" href="#top">J. P. Samson</a>
        <nav aria-label="Sections">
          <a href="#experience">Experience</a>
          <a href="#apps">Apps</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="tarp hero" id="top" aria-labelledby="name">
          <Grommets />
          <div className="hem">
            <h1 id="name" className="headline">
              <span className="name">Joaquin Paulo Samson</span>
              <span className="ribbon">Data Engineer who builds apps</span>
            </h1>
            <p className="lede">
              Data Engineer at Nasdaq, based in Bulacan. I automate data work and build the desktop, mobile and web apps that run it.
            </p>
            <ul className="bursts" aria-label="Results">
              {results.map((r, i) => (
                <Starburst key={r.figure} index={i} {...r} />
              ))}
            </ul>
            <div className="actions">
              <EmailTag />
              <a className="quiet" href={RESUME} download>
                <DownloadSimple size={20} weight="bold" aria-hidden="true" /> Resume (PDF)
              </a>
              <a className="quiet" href={LINKS.linkedin} target="_blank" rel="noreferrer">
                <LinkedinLogo size={20} weight="bold" aria-hidden="true" /> LinkedIn
              </a>
              <a className="quiet" href={LINKS.github} target="_blank" rel="noreferrer">
                <GithubLogo size={20} weight="bold" aria-hidden="true" /> GitHub
              </a>
            </div>
          </div>
        </section>

        <section className="open" aria-label="What I am looking for">
          <p><strong>Open to</strong> {openTo.roles}.</p>
          <p><strong>Where</strong> {openTo.where}.</p>
        </section>

        <section className="band" id="experience" aria-labelledby="exp-h">
          <h2 id="exp-h" className="section-title">Experience</h2>
          <ol className="axis">
            {roles.map((r) => (
              <li key={r.title} className={r.current ? 'stop current' : 'stop'}>
                <p className="years">{r.years}</p>
                <div className="panel">
                  <h3>
                    {r.title}
                    <span className="org">{r.org}, {r.place}</span>
                  </h3>
                  <ul>
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="band apps-band" id="apps" aria-labelledby="apps-h">
          <h2 id="apps-h" className="section-title">Apps I build</h2>
          <div className="apps">
            {apps.map((a) => (
              <article key={a.name} className="app">
                <h3>{a.name}</h3>
                <p className="label">
                  <span>{a.where}</span>
                  <span>{a.stack.join(', ')}</span>
                </p>
                <p>{a.body}</p>
                <p className="note"><LockSimple size={16} weight="bold" aria-hidden="true" /> {a.note}</p>
              </article>
            ))}
          </div>

          <h3 className="sub-title">How I work with AI</h3>
          <dl className="ai">
            {aiPractice.map((a) => (
              <div key={a.tool}>
                <dt>{a.tool}<span>{a.where}</span></dt>
                <dd>{a.how}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="band" id="projects" aria-labelledby="proj-h">
          <h2 id="proj-h" className="section-title">Projects</h2>
          <p className="intro">
            Data and web projects on GitHub. Most started from a tutorial, and each one credits its source.
          </p>
          <ul className="projects">
            {[...projects].sort((a, b) => b.year - a.year).map((p) => (
              <li key={p.name}>
                <a href={p.href} target="_blank" rel="noreferrer">
                  <span className="p-name">{p.name}<ArrowUpRight size={22} weight="bold" aria-hidden="true" /></span>
                  <span className="p-body">{p.body}</span>
                  <span className="label">
                    <span>{p.year}</span>
                    <span>{p.kind}</span>
                    <span>{p.stack}</span>
                    <span>Source: {p.source}</span>
                  </span>
                </a>
                {p.demos && (
                  <div className="project-demos">
                    {p.demos.map(({ label, href }) => (
                      <a key={href} href={href} target="_blank" rel="noreferrer">
                        {label} <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <p className="more">
            More guided data projects are on my <a href={LINKS.datacamp} target="_blank" rel="noreferrer">DataCamp portfolio</a>.
          </p>
        </section>

        <section className="band skills-band" aria-labelledby="skills-h">
          <h2 id="skills-h" className="section-title">Skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="tarp closing" id="contact" aria-labelledby="contact-h">
          <Grommets />
          <div className="hem">
            <h2 id="contact-h" className="close-title">Hiring for data, automation or app work?</h2>
            <p className="address"><a href={mailto}>{EMAIL}</a></p>
            <div className="actions">
              <EmailTag>Email me</EmailTag>
              <CopyEmail />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>Joaquin Paulo Samson, Bulacan, Philippines</p>
        <p>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKS.datacamp} target="_blank" rel="noreferrer">DataCamp</a>
          <a href={RESUME} download>Resume</a>
        </p>
      </footer>
    </>
  );
}
