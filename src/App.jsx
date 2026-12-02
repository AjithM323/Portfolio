import { useEffect, useState } from 'react'
import './App.css'
import resumeUrl from './assets/Ajith-M-Resume.pdf'

const profile = {
  name: 'Ajith M',
  role: 'Software Engineer at UST Global',
  tagline:
    'I build responsive, user-friendly web applications, from clean interfaces to the APIs and databases behind them.',
  email: 'ajithm3223@gmail.com',
  phone: '+91 6381034962',
  location: 'Trivandrum, Kerala',
  about: [
    'I am currently a Software Engineer at UST Global in Trivandrum. I graduated in Computer Science & Business Systems (B.Tech, 2025) from Kalaignarkarunanidhi Institute of Technology, Coimbatore, with a CGPA of 7.86.',
    'I have hands-on experience with frontend development in React and JavaScript, backend work with Node.js and Next.js, and SQL databases. I enjoy turning ideas into working products and I am looking for a software engineering role where I can keep growing.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/AjithM323' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/ajith-m-409bbb286' },
  ],
}

const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React JS', 'Angular'] },
  { group: 'Backend & Data', items: ['Node.js', 'Next.js', 'ASP.NET Core',, 'SQL', 'MongoDB'] },
  { group: 'Languages & Tools', items: ['C', 'Java (OOP)', 'Git & GitHub', 'PHP', 'Vercel'] },
]

const softSkills = ['Team management', 'Leadership', 'Collaboration']

const experience = [
  {
    role: 'Software Engineering Intern',
    company: 'Ascentware',
    period: 'Dec 2025 – Feb 2026',
    points: [
      'Built frontend features with HTML, CSS, JavaScript and React JS, plus basic React Native.',
      'Assisted backend development with Node.js and Next.js and performed SQL database operations.',
      'Used GitHub for version control and team collaboration.',
    ],
  },
  {
    role: 'Intern',
    company: 'Hapag-Lloyd Technology Center',
    period: 'June 2024 – July 2024',
    points: [
      'Contributed to a Help Page for the FIS3 system, streamlining data transfer between websites.',
      'Gained exposure to a professional working culture and organisational environment.',
    ],
  },
  {
    role: 'Web Application Intern',
    company: 'Internship',
    period: 'June 2023 – July 2023',
    points: ['Built web application features using HTML, CSS and JavaScript to improve user interaction.'],
  },
]

const projects = [
  {
    title: 'Healthcare Management System',
    description:
      'A full-stack platform where patients book appointments, doctors manage patient records, and administrators oversee the whole system.',
    tags: ['ASP.NET Core', 'Angular', 'Blazor', 'SQL Server', 'RabbitMQ', 'Redis', 'Elasticsearch'],
    href: 'https://github.com/AjithM323/HealthCare-Management-System',
    art: 'healthcare',
  },
  {
    title: 'Insurance Premium Calculator',
    description:
      'A web application that helps users compare insurance premiums and find the plan that best suits them, based on a calculator used in finance and insurance.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    href: 'https://github.com/AjithM323/premium_calc',
    art: 'insurance',
  },
  {
    title: 'Product Mentor',
    description:
      'A platform that analyses product reviews with sentiment analysis, recommends products by user preference, and includes a chatbot and reward system.',
    tags: ['Node.js', 'MongoDB', 'Python'],
    href: 'https://github.com/AjithM323/Product-mentor',
    art: 'mentor',
  },
  {
    title: 'Portfolio',
    description:
      'A responsive portfolio site with a clean UI, built with HTML, CSS and Bootstrap and deployed on Vercel.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'Vercel'],
    href: 'https://ajithdev.vercel.app/',
    art: 'portfolio',
  },
]

const education = [
  {
    degree: 'B.Tech, Computer Science & Business Systems (CSBS)',
    school: 'Kalaignarkarunanidhi Institute of Technology, Coimbatore',
    period: '2021 – 2025',
    detail: 'CGPA: 7.86',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Stanes Anglo Indian Higher Secondary School, Coonoor',
    period: '2020 – 2021',
    detail: '77%',
  },
]

const certifications = [
  'Claude Certified Developer – Foundation',
  'Artificial Intelligence Certification – Springboard',
  'Agile Certification – Springboard',
  'NPTEL Certification in C Programming',
  'Finalist, KAVACH-23 Hackathon',
]

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function defaultTheme() {
  const hour = new Date().getHours()
  return hour >= 6 && hour < 18 ? 'light' : 'dark'
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || defaultTheme()
    } catch {
      return defaultTheme()
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }, [theme])

  return [theme, () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))]
}

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          AM<span>.</span>
        </a>

        <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to night mode' : 'Switch to day mode'}
            title={theme === 'light' ? 'Night mode' : 'Day mode'}
          >
            {theme === 'light' ? (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" fill="currentColor" />
                <path
                  d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </nav>

        <button
          className="nav-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-shapes" aria-hidden="true">
        <span />
        <span />
        <span />
        <svg className="hero-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="none" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
      </div>
      <div className="container hero-inner">
        <div className="code-wrap" aria-hidden="true">
          <span className="code-chip chip-a">{'</>'}</span>
          <span className="code-chip chip-b">{'{ }'}</span>
          <span className="code-chip chip-c">git</span>
          <div className="code-card">
            <div className="code-bar">
              <span />
              <span />
              <span />
              <em>ajith.tsx</em>
            </div>
            <pre>
              <code>
                <span className="k">const</span> <span className="v">engineer</span> = {'{'}
                {'\n'}  <span className="p">name</span>: <span className="s">&quot;Ajith M&quot;</span>,
                {'\n'}  <span className="p">role</span>: <span className="s">&quot;Software Engineer&quot;</span>,
                {'\n'}  <span className="p">company</span>: <span className="s">&quot;UST Global&quot;</span>,
                {'\n'}  <span className="p">stack</span>: [<span className="s">&quot;React&quot;</span>, <span className="s">&quot;Node.js&quot;</span>, <span className="s">&quot;SQL&quot;</span>],
                {'\n'}{'}'}
                <span className="caret" />
              </code>
            </pre>
          </div>
        </div>
        <p className="eyebrow">Hi, I&apos;m</p>
        <h1>
          <span className="gradient-text">{profile.name}</span>
        </h1>
        <p className="role">{profile.role}</p>
        <p className="tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View my work</a>
          <a href="#contact" className="btn btn-ghost">Get in touch</a>
          <a href={resumeUrl} download="Ajith-M-Resume.pdf" className="btn btn-ghost">Download resume</a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section reveal">
      <div className="container">
        <h2 className="section-title">About me</h2>
        <div className="about-layout">
          <div className="about-grid">
            {profile.about.map((paragraph, i) => (
              <p key={i} className="about-text">{paragraph}</p>
            ))}
            <div className="about-edu">
              <h3>Education</h3>
              {education.map((e) => (
                <div key={e.degree} className="about-edu-item">
                  <strong>{e.degree}</strong>
                  <span>
                    {e.school} · {e.period} · {e.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <aside className="profile-card">
            <div className="avatar" aria-hidden="true">AM</div>
            <h3>{profile.name}</h3>
            <p className="profile-role">{profile.role}</p>
            <ul className="profile-meta">
              <li>
                <span>Company</span>UST Global
              </li>
              <li>
                <span>Location</span>{profile.location}
              </li>
              <li>
                <span>Education</span>B.Tech CSBS, 2025
              </li>
            </ul>
            <div className="profile-stats">
              <div>
                <strong>3</strong>
                <span>Internships</span>
              </div>
              <div>
                <strong>4</strong>
                <span>Projects</span>
              </div>
              <div>
                <strong>5</strong>
                <span>Certifications</span>
              </div>
            </div>
          </aside>
        </div>
        <div className="link-row">
          {profile.links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="pill">
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

const frontendRing = ['HTML', 'CSS', 'JavaScript', 'React JS', 'Angular', 'Bootstrap', 'React Native']
const backendRing = ['Node.js', 'Next.js', 'ASP.NET Core', 'Python', 'SQL', 'MongoDB']

function SkillRing({ title, items }) {
  return (
    <div className="radial" aria-label={`${title} skills`}>
      <div className="radial-ring radial-ring-outer" aria-hidden="true" />
      <div className="radial-ring radial-ring-inner" aria-hidden="true" />
      <div className="radial-orbit">
        {items.map((tech, i) => {
          const angle = (i / items.length) * 2 * Math.PI - Math.PI / 2
          const x = 50 + 36 * Math.cos(angle)
          const y = 50 + 36 * Math.sin(angle)
          return (
            <span
              key={tech}
              className="radial-node"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <b>{tech}</b>
            </span>
          )
        })}
      </div>
      <div className="radial-core">
        <strong>{title}</strong>
      </div>
    </div>
  )
}

const softCards = [
  {
    title: 'Team management',
    desc: 'Keeping work organised and moving forward as a team.',
    icon: (
      <>
        <circle cx="12" cy="8" r="3" />
        <circle cx="6" cy="15" r="2.4" />
        <circle cx="18" cy="15" r="2.4" />
        <path d="M6 21c0-3 2.7-4.5 6-4.5s6 1.5 6 4.5" />
      </>
    ),
  },
  {
    title: 'Leadership',
    desc: 'Taking ownership and guiding work to a clear outcome.',
    icon: <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3.1-5.4 3.1 1.2-6-4.5-4.2 6.1-.7z" />,
  },
  {
    title: 'Collaboration',
    desc: 'Working closely with teammates, sharing code and feedback.',
    icon: (
      <>
        <circle cx="9" cy="12" r="5.5" />
        <circle cx="15" cy="12" r="5.5" />
      </>
    ),
  },
]

function SoftSkills() {
  return (
    <div className="soft-skills">
      <h3>Soft skills</h3>
      <div className="soft-grid">
        {softCards.map((card) => (
          <article key={card.title} className="soft-card">
            <div className="soft-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {card.icon}
              </svg>
            </div>
            <h4>{card.title}</h4>
            <p>{card.desc}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="section section-alt reveal">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="ring-grid">
          <SkillRing title="Frontend" items={frontendRing} />
          <SkillRing title="Backend" items={backendRing} />
        </div>
        <SoftSkills />
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section reveal">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experience.map((job) => (
            <article key={job.role + job.company} className="timeline-item">
              <div className="timeline-head">
                <h3>{job.role}</h3>
                <span className="period">{job.period}</span>
              </div>
              <p className="company">{job.company}</p>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="achievements">
          <h3 className="sub-title">Certifications & achievements</h3>
          <div className="badge-grid">
            {certifications.map((c, i) => (
              <article key={c} className="badge-card" style={{ '--i': i }}>
                <div className="badge-medal" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="9" r="6" />
                    <path d="M8.5 14L7 21l5-2.5L17 21l-1.5-7" />
                  </svg>
                </div>
                <p>{c}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectArt({ kind }) {
  const arts = {
    healthcare: (
      <>
        <rect width="320" height="170" className="art-bg" />
        <rect x="24" y="22" width="272" height="126" rx="14" className="art-s" />
        <g className="float">
          <path
            d="M0 8 C0 3 4 0 8 0 C10 0 12 1 12 3 C12 1 14 0 16 0 C20 0 24 3 24 8 C24 16 12 24 12 24 C12 24 0 16 0 8Z"
            transform="translate(44 40) scale(1.6)"
            className="art-b"
          />
        </g>
        <rect x="44" y="92" width="60" height="6" rx="3" className="art-m" />
        <rect x="44" y="104" width="40" height="6" rx="3" className="art-m" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={128 + i * 24}
            y={130 - [46, 70, 38, 82, 58][i]}
            width="14"
            height={[46, 70, 38, 82, 58][i]}
            rx="4"
            className="art-a bar"
          />
        ))}
        <rect x="250" y="34" width="30" height="30" rx="8" className="art-b" />
        <path d="M265 40 V58 M256 49 H274" className="art-stroke-s" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
    insurance: (
      <>
        <rect width="320" height="170" className="art-bg" />
        <circle cx="92" cy="85" r="36" fill="none" className="art-m" strokeWidth="14" />
        <circle
          cx="92"
          cy="85"
          r="36"
          fill="none"
          className="art-b ring"
          strokeWidth="14"
          strokeDasharray="150 226"
          transform="rotate(-90 92 85)"
        />
        <rect x="150" y="104" width="22" height="30" rx="5" className="art-m" />
        <rect x="180" y="86" width="22" height="48" rx="5" className="art-m" />
        <rect x="210" y="68" width="22" height="66" rx="5" className="art-a" />
        <g className="float">
          <path
            d="M236 26 L262 36 V60 C262 76 252 88 236 96 C220 88 210 76 210 60 V36 Z"
            className="art-a"
          />
          <path d="M226 60 L234 68 L248 50" fill="none" className="art-stroke-s" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </>
    ),
    mentor: (
      <>
        <rect width="320" height="170" className="art-bg" />
        <rect x="24" y="30" width="130" height="110" rx="14" className="art-s" />
        <rect x="42" y="48" width="44" height="44" rx="10" className="art-b bar" />
        <rect x="98" y="52" width="42" height="7" rx="3.5" className="art-m" />
        <rect x="98" y="66" width="30" height="7" rx="3.5" className="art-m" />
        <text x="42" y="112" fontSize="14" className="art-b">★★★★☆</text>
        <rect x="42" y="122" width="90" height="6" rx="3" className="art-m" />
        <rect x="168" y="36" width="122" height="46" rx="14" className="art-a float" />
        <rect x="184" y="52" width="80" height="6" rx="3" className="art-stroke-s-fill" />
        <rect x="184" y="64" width="54" height="6" rx="3" className="art-stroke-s-fill" />
        <rect x="200" y="96" width="96" height="40" rx="14" className="art-m" />
        <rect x="216" y="112" width="60" height="6" rx="3" className="art-b" />
      </>
    ),
    portfolio: (
      <>
        <rect width="320" height="170" className="art-bg" />
        <rect x="36" y="22" width="248" height="128" rx="12" className="art-s" />
        <rect x="36" y="22" width="248" height="22" rx="12" className="art-m" />
        <circle cx="50" cy="33" r="4" className="art-a" />
        <circle cx="62" cy="33" r="4" className="art-b" />
        <circle cx="74" cy="33" r="4" className="art-m" />
        <rect x="56" y="56" width="110" height="12" rx="6" className="art-a" />
        <rect x="56" y="74" width="88" height="6" rx="3" className="art-m" />
        <rect x="56" y="86" width="72" height="6" rx="3" className="art-m" />
        <rect x="56" y="104" width="90" height="34" rx="8" className="art-b bar" />
        <rect x="170" y="56" width="98" height="30" rx="8" className="art-m" />
        <rect x="170" y="96" width="98" height="42" rx="8" className="art-a bar" />
      </>
    ),
  }

  const label = {
    healthcare: 'Healthcare dashboard illustration',
    insurance: 'Insurance premium illustration',
    mentor: 'Product review and chat illustration',
    portfolio: 'Portfolio website illustration',
  }[kind]

  return (
    <svg viewBox="0 0 320 170" className="project-art" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      {arts[kind]}
    </svg>
  )
}

function Projects() {
  return (
    <section id="projects" className="section section-alt reveal">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-thumb">
                <ProjectArt kind={project.art} />
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a href={project.href} target="_blank" rel="noreferrer" className="card-link">
                  View project →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section reveal">
      <div className="container contact-inner">
        <h2 className="section-title">Let&apos;s work together</h2>
        <p className="contact-lead">
          Have an opportunity or a project in mind? Send me a message and I&apos;ll get back to you.
        </p>

        <ul className="contact-details">
          <li>
            <span>Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <span>Phone</span>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
          </li>
          {profile.links.map((link) => (
            <li key={link.label}>
              <span>{link.label}</span>
              <a href={link.href} target="_blank" rel="noreferrer">{link.href.replace(/^https?:\/\//, '')}</a>
            </li>
          ))}
        </ul>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label>
            Message
            <textarea
              rows="5"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <button type="submit" className="btn btn-primary">Send message</button>
          {sent && <p className="form-status">Opening your email app…</p>}
        </form>
      </div>
    </section>
  )
}

function useInteractive() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))

    const onMove = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--my', `${e.clientY}px`)
    }
    if (!reduce) window.addEventListener('pointermove', onMove)

    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])
}

export default function App() {
  const [theme, toggleTheme] = useTheme()
  useInteractive()

  return (
    <>
      <div className="cursor-glow" aria-hidden="true" />
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} {profile.name}. Crafted with code and coffee.</p>
        </div>
      </footer>
    </>
  )
}
