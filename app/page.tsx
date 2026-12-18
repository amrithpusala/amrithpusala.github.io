import type { CSSProperties, ReactNode } from 'react'
import CdPrompt from '@/components/CdPrompt'
import SectionRail from '@/components/SectionRail'
import { HTF_LOGO } from './logos'

/* ------------------------------------------------------------------ */
/* Content. Edit here; the layout below renders whatever is listed.    */
/* ------------------------------------------------------------------ */

const DIRECTORIES = [
  { href: '#research', name: 'research/', count: '1 lab' },
  { href: '#experience', name: 'professional-experience/', count: '2 roles' },
  { href: '#involvement', name: 'involvement/', count: '4 orgs' },
  { href: '#projects', name: 'projects/', count: '4 projects' },
  { href: '#honors', name: 'honors/', count: '3 awards' },
]

// The first three show by default; the rest sit behind "more results".
const RESEARCH = [
  {
    what: 'Reproduced a training-free counterfactual pipeline (paper accepted at AAAI) on all 186 CARLA cases, matching its recovery score',
    fig: '0.682 vs 0.682',
  },
  {
    what: "Rendered counterfactuals in reconstructed real driving scenes: a scripted lead-car brake on nuScenes matched the CARLA benchmark's effect size",
    fig: '0.039 vs 0.029',
  },
  {
    what: 'Building a counterfactual benchmark from reconstructed real driving scenes with reactive simulated traffic (Waymax)',
    fig: 'in progress',
  },
  {
    what: 'Showed depth-warped counterfactuals degrade over the prediction horizon, barely beating a copied frame',
    fig: 'LPIPS 0.098 to 0.294',
  },
  {
    what: 'Gaussian splatting reconstruction (OmniRe) beat depth warping on static scenes in CARLA (12 cases)',
    fig: '+5.3 dB PSNR',
  },
  {
    what: 'Built a ground-truth-free check that flags bad novel views from the share of a car the cameras never saw',
    fig: '\u03c4 = 0.81',
  },
  {
    what: 'Converted Waymo Perception scenes into Waymax traffic-simulator scenarios and back with a near-lossless round trip',
    fig: '< 0.1 mm error',
  },
  {
    what: 'Rendered a simulator-controlled brake on real Waymo footage, with edit checks passing',
    fig: '7 of 8 checks',
  },
]
const SHOWN = 3

// Logo: the org's favicon (via Google's favicon service), an inlined image,
// or a monogram tile in the site's own style.
type Logo = { domain?: string; src?: string; text?: string }
const fav = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=128`

type Step = { title: string; date: string; body: ReactNode; current?: boolean }
type Entry = {
  org: string
  logo: Logo
  date: string
  role?: string
  body?: ReactNode
  steps?: Step[]
}

const LAB: Entry = {
  org: 'Purdue Digital Twin Lab',
  logo: { domain: 'purdue.edu' },
  role: 'Undergraduate Researcher',
  date: 'Oct 2026 to present',
  body: 'Counterfactual prediction for autonomous-driving world models: what a camera would have seen if the car had driven a different path. Advised by Prof. Ziran Wang, mentored by Dr. Jiaru Zhang.',
}

const EXPERIENCE: Entry[] = [
  {
    org: 'Johnson & Johnson',
    logo: { domain: 'jnj.com' },
    role: 'Software Developer (R)',
    date: 'Aug to Dec 2026',
    body: "Shipped 6 merge-ready PRs to an internal R package for clinical pharmacology, adding ~100 unit tests (98 to 100% coverage) and fixing a bug that wiped users' workspace variables.",
  },
  {
    org: 'MSquare Technologies',
    logo: { domain: 'msquaretechnology.com' },
    role: 'Software Engineering Intern, DataAgentX',
    date: 'Jun to Aug 2026',
    body: 'Owned the natural-language feature of an LLM agent that turns plain-English requests into data pipelines. Merged 8 PRs in 6 weeks.',
  },
]

const INVOLVEMENT: Entry[] = [
  {
    org: 'Hack the Future at Purdue',
    logo: { src: HTF_LOGO },
    date: 'Sep 2025 to present',
    steps: [
      {
        title: 'Project Manager',
        date: 'Oct 2026 to present',
        current: true,
        body: 'One of 8 team leads picked from 600+ applicants, leading a year-long pro bono build for a nonprofit.',
      },
      {
        title: 'Software Engineer',
        date: 'Sep 2025 to present',
        body: "Built the backend API, auth, and access control for a nonprofit's football tournament platform serving 400+ players.",
      },
    ],
  },
  {
    org: 'ML@Purdue',
    logo: { domain: 'mlpurdue.com' },
    date: 'Jan 2026 to present',
    steps: [
      {
        title: 'Finance Committee',
        date: 'Sep 2026 to present',
        current: true,
        body: "Help manage the club's $5K budget for 500+ members.",
      },
      {
        title: 'Machine Learning Engineer',
        date: 'Jan to May 2026',
        body: (
          <>
            Built <a href="#projects">CodeSentry</a> and presented it at the
            Spring 2026 symposium.
          </>
        ),
      },
    ],
  },
  {
    org: 'Google Developer Groups',
    logo: { domain: 'gdg.community.dev' },
    role: 'Software Engineer',
    date: 'Jan to May 2026',
    body: 'Built the pipeline behind an AI fitness-coaching app: Flutter client, Cloud Functions, and the Gemini API.',
  },
  {
    org: 'Code Ninjas',
    logo: { domain: 'codeninjas.com' },
    role: 'Coding Instructor',
    date: 'Nov 2023 to Aug 2026, seasonal',
    body: 'Taught Java, Python, and JavaScript to 70+ students from kindergarten through 9th grade.',
  },
]

const PROJECTS = [
  {
    name: 'CodeSentry',
    what: 'GitHub App that reviews pull requests with cross-file context.',
    fig: '73.4% recall',
    live: 'https://code-sentry-ai.vercel.app',
    source: 'https://github.com/amrithpusala/CodeSentry',
  },
  {
    name: 'PokerLens',
    what: 'Neural network that stands in for 200K Monte Carlo simulations of poker hand equity.',
    fig: '6,000x faster',
    live: 'https://pokerlens-psi.vercel.app',
    source: 'https://github.com/amrithpusala/pokerlens',
  },
  {
    name: 'SymptoScan',
    what: 'Diagnostic matching over 40,000+ MIMIC-IV records.',
    fig: '12% less error',
    source: 'https://github.com/25sreddy/Sympto-Scan',
  },
  {
    name: 'LegalLens',
    what: 'NLP app that simplifies legal text.',
    fig: '2nd, Congressional App Challenge',
  },
]

const HONORS = [
  {
    place: '1st',
    what: 'Jane Street Mystery Planet Trading Competition',
    date: 'Jul 2026',
  },
  {
    place: '2nd',
    what: 'Congressional App Challenge, PA-06 (LegalLens)',
    date: 'Dec 2024',
  },
  {
    place: '5th',
    what: 'TSA National Conference, Software Development (SymptoScan); 1st in Pennsylvania',
    date: 'Jun 2024',
  },
]

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

// Stagger for the landing lines, in milliseconds.
const delay = (ms: number) => ({ '--i': ms }) as CSSProperties

function Prompt({ children, count }: { children: ReactNode; count?: string }) {
  return (
    <header className="sec-head">
      <h2>
        <span className="p">$</span> {children}
      </h2>
      {count && <span className="sec-count">{count}</span>}
    </header>
  )
}

function LogoTile({ logo }: { logo: Logo }) {
  return (
    <span className="logo-wrap" aria-hidden="true">
      <span className="logo">
        {logo.domain || logo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logo.src ?? fav(logo.domain as string)}
            alt=""
            width={44}
            height={44}
            loading="lazy"
          />
        ) : (
          <span className="mono-tile">{logo.text}</span>
        )}
      </span>
    </span>
  )
}

function Item({ entry, children }: { entry: Entry; children?: ReactNode }) {
  return (
    <article className="item with-logo rv">
      <LogoTile logo={entry.logo} />
      <div className="item-main">
        <h3 className="org">{entry.org}</h3>
        {entry.role && <p className="role">{entry.role}</p>}
        <p className="date">{entry.date}</p>
        {entry.body && <p className="body">{entry.body}</p>}
        {children}
        {entry.steps && (
          <div className="timeline">
            {entry.steps.map((step) => (
              <div
                key={step.title}
                className={step.current ? 'step current' : 'step'}
              >
                <p className="role">{step.title}</p>
                <p className="date">{step.date}</p>
                <p className="body">{step.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

function Finding({ row }: { row: { what: string; fig: string } }) {
  return (
    <li className="finding">
      <span className="what">{row.what}</span>
      <span className="fig">{row.fig}</span>
    </li>
  )
}

export default function Home() {
  return (
    <div className="wrap">
      <SectionRail />
      <section id="top" className="landing">
        <p className="dim ln" style={delay(150)}>
          amrith@purdue:~<span className="p"> $</span> whoami
        </p>
        <div className="who ln" style={delay(550)}>
          <h1>Amrith Pusala</h1>
          <span className="dim">cs + math @ Purdue</span>
        </div>
        <p className="dim ln" style={delay(1000)}>
          amrith@purdue:~<span className="p"> $</span> ls -l
        </p>
        <nav className="dirs" aria-label="Sections">
          {DIRECTORIES.map((dir, i) => (
            <a
              key={dir.href}
              className="dir ln"
              href={dir.href}
              style={delay(1300 + i * 120)}
            >
              <span className="perm">drwxr-xr-x</span>
              <span className="name">{dir.name}</span>
              <span className="count">{dir.count}</span>
            </a>
          ))}
        </nav>
        <CdPrompt />
        <p className="hint ln" style={delay(2200)}>
          click a directory, or type its name and press enter
        </p>
      </section>

      <main>
        <section id="about" className="section first">
          <Prompt>cat about.txt</Prompt>
          <p className="about-lead rv">
            I like problems where a slow, expensive computation can be replaced
            by a fast learned one, and I care about checking that the result is
            actually right.
          </p>
          <p className="meta rv">
            B.S. Computer Science (Machine Intelligence), Math minor, May 2029.
            West Lafayette, IN.
          </p>
        </section>

        <section id="research" className="section">
          <Prompt count="1 lab">ls research/</Prompt>
          <div className="items">
            <Item entry={LAB}>
              <ul className="findings">
                {RESEARCH.slice(0, SHOWN).map((row) => (
                  <Finding key={row.what} row={row} />
                ))}
              </ul>
              <details className="more">
                <summary>{RESEARCH.length - SHOWN} more results</summary>
                <ul className="findings">
                  {RESEARCH.slice(SHOWN).map((row) => (
                    <Finding key={row.what} row={row} />
                  ))}
                </ul>
              </details>
            </Item>
          </div>
        </section>

        <section id="experience" className="section">
          <Prompt count="2 roles">ls professional-experience/</Prompt>
          <div className="items">
            {EXPERIENCE.map((entry) => (
              <Item key={entry.org} entry={entry} />
            ))}
          </div>
        </section>

        <section id="involvement" className="section">
          <Prompt count="4 orgs">ls involvement/</Prompt>
          <div className="items">
            {INVOLVEMENT.map((entry) => (
              <Item key={entry.org} entry={entry} />
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <Prompt count="4 projects">ls projects/</Prompt>
          <div className="items">
            {PROJECTS.map((project) => (
              <article key={project.name} className="item rv">
                <div className="item-head">
                  <h3 className="org">{project.name}</h3>
                  {(project.live || project.source) && (
                    <span className="links">
                      {project.live && <a href={project.live}>live</a>}
                      {project.source && <a href={project.source}>source</a>}
                    </span>
                  )}
                </div>
                <p className="body">{project.what}</p>
                <p className="fig">{project.fig}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="honors" className="section">
          <Prompt count="3 awards">ls honors/</Prompt>
          <ul className="honors">
            {HONORS.map((honor) => (
              <li key={honor.what} className="honor rv">
                <span className="place">{honor.place}</span>
                <span className="what">{honor.what}</span>
                <span className="date">{honor.date}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="contact">
        <span className="dim">
          <span className="p">$</span> cat contact
        </span>
        <a href="mailto:apusala@purdue.edu">email</a>
        <a href="https://github.com/amrithpusala">github</a>
        <a href="https://www.linkedin.com/in/amrithpusala">linkedin</a>
        <a className="home" href="#top">
          cd ~
        </a>
      </footer>
    </div>
  )
}
