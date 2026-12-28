import { useState, useEffect, useRef } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  Maximize2,
  Menu,
  X,
} from 'lucide-react'
import {
  PROFILE,
  EXPERIENCE,
  FEATURED_PROJECTS,
  ARCHIVE_PROJECTS,
  EDUCATION,
  SKILL_CATEGORIES,
} from './data/portfolioData'

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]'

const getEmail = () => `${PROFILE.emailParts.user}@${PROFILE.emailParts.domain}`

const getProjectFromHash = () => {
  if (typeof window === 'undefined') return null
  const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i)
  if (!match) return null
  return FEATURED_PROJECTS.find((p) => p.id === match[1]) || null
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('theme')
        if (saved === 'light') return false
        if (saved === 'dark') return true
      } catch {
        // Ignore storage restrictions in private browsing modes
      }
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return false
      }
    }
    return true
  })

  const [copiedEmail, setCopiedEmail] = useState(false)
  const [emailRevealed, setEmailRevealed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(() => getProjectFromHash())
  const [zoomedProject, setZoomedProject] = useState(null)
  const copyTimeoutRef = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      localStorage.setItem('theme', darkMode ? 'dark' : 'light')
    } catch {
      // Ignore storage restrictions in private browsing modes
    }
  }, [darkMode])

  useEffect(() => {
    const onHashChange = () => {
      setActiveProject(getProjectFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen && !activeProject && !zoomedProject) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (zoomedProject) {
          setZoomedProject(null)
        } else if (activeProject) {
          closeProjectDrawer()
        } else {
          setMobileMenuOpen(false)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen, activeProject, zoomedProject])

  useEffect(() => {
    if (!activeProject && !zoomedProject) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [activeProject, zoomedProject])

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current)
      }
    }
  }, [])

  const openProjectDrawer = (project) => {
    setActiveProject(project)
    if (typeof window !== 'undefined') {
      const targetHash = `#project/${project.id}`
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash)
      }
    }
  }

  const closeProjectDrawer = () => {
    setZoomedProject(null)
    setActiveProject(null)
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    }
  }

  const navigateProject = (direction) => {
    if (!activeProject) return
    const idx = FEATURED_PROJECTS.findIndex((p) => p.id === activeProject.id)
    const nextIdx = (idx + direction + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    openProjectDrawer(FEATURED_PROJECTS[nextIdx])
  }

  const handleCopyEmail = async () => {
    const address = getEmail()
    setEmailRevealed(true)
    try {
      await navigator.clipboard.writeText(address)
      setCopiedEmail(true)
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current)
      }
      copyTimeoutRef.current = setTimeout(() => setCopiedEmail(false), 2500)
    } catch {
      window.location.href = `mailto:${address}`
    }
  }

  const handleOpenEmail = () => {
    setEmailRevealed(true)
    window.location.href = `mailto:${getEmail()}`
  }

  const navLinks = [
    { num: '01', label: 'Projects', href: '#projects' },
    { num: '02', label: 'Experience', href: '#experience' },
    { num: '03', label: 'Education', href: '#education' },
    { num: '04', label: 'Skills', href: '#skills' },
    { num: '05', label: 'Contact', href: '#contact' },
  ]

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[var(--accent)] focus:text-[var(--accent-ink)] focus:text-xs focus:font-mono ${FOCUS_RING}`}
      >
        Skip to main content
      </a>

      {/* Sticky 1px Swiss Masthead */}
      <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            className={`inline-flex items-center gap-2.5 group rounded-[2px] ${FOCUS_RING}`}
            aria-label="Ethan Pugh Home"
          >
            <span className="w-2 h-2 bg-[var(--accent)] inline-block shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase text-[var(--ink)]">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`font-mono text-xs text-[var(--muted)] hover:text-[var(--ink)] transition-colors rounded-[2px] ${FOCUS_RING}`}
              >
                <span className="text-[var(--accent)] mr-1">{item.num}</span>
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--rule)] rounded-[3px] font-mono text-xs text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors ${FOCUS_RING}`}
              aria-label="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
              <span>@{PROFILE.username}</span>
            </a>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className={`px-2.5 py-1.5 border border-[var(--rule)] rounded-[3px] font-mono text-xs uppercase tracking-wider text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer ${FOCUS_RING}`}
              aria-label="Toggle colour theme"
              title={darkMode ? 'Switch to Warm Paper (light)' : 'Switch to Charcoal (dark)'}
            >
              {darkMode ? 'Paper' : 'Charcoal'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`md:hidden p-1.5 border border-[var(--rule)] rounded-[3px] text-[var(--ink)] cursor-pointer ${FOCUS_RING}`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[var(--rule)] bg-[var(--bg)] px-5 py-3 divide-y divide-[var(--rule)]"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between py-2.5 font-mono text-xs text-[var(--ink)] ${FOCUS_RING}`}
              >
                <span>
                  <span className="text-[var(--accent)] mr-2">{item.num}</span>
                  {item.label}
                </span>
                <span className="text-[var(--muted)]">↓</span>
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section id="about" className="border-b border-[var(--rule)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Statement */}
              <div className="lg:col-span-8 space-y-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                  {PROFILE.eyebrow}
                </p>

                <div className="space-y-3">
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.98] text-[var(--ink)]">
                    {PROFILE.name}
                  </h1>
                  <p className="text-lg sm:text-xl font-medium text-[var(--muted)]">
                    {PROFILE.title}
                  </p>
                </div>

                <p className="text-base text-[var(--ink)]/85 leading-relaxed max-w-2xl">
                  {PROFILE.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
                  <a
                    href="#projects"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] bg-[var(--accent)] text-[var(--accent-ink)] font-medium hover:opacity-90 transition-opacity ${FOCUS_RING}`}
                  >
                    <span>Selected Work</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] border border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)] transition-colors ${FOCUS_RING}`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>github.com/{PROFILE.username}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] border border-[var(--rule)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer ${FOCUS_RING}`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span className="text-[var(--ink)]">Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{emailRevealed ? getEmail() : 'Copy Email'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Column: Swiss Specification Sheet */}
              <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[var(--rule)] pt-6 lg:pt-0 lg:pl-8 space-y-5">
                <div className="flex items-center gap-3.5">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    width="48"
                    height="48"
                    className="w-12 h-12 rounded-[3px] object-cover border border-[var(--rule)]"
                  />
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[var(--ink)] font-semibold">
                      @{PROFILE.username}
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-0.5">
                      {PROFILE.credentials}
                    </div>
                  </div>
                </div>

                <dl className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] font-mono text-xs">
                  {PROFILE.specs.map((row) => (
                    <div key={row.label} className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-[var(--muted)] shrink-0">{row.label}</dt>
                      <dd className="text-[var(--ink)] text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex items-center justify-between font-mono text-xs text-[var(--muted)]">
                  <button
                    type="button"
                    onClick={handleOpenEmail}
                    className={`inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors cursor-pointer rounded-[2px] ${FOCUS_RING}`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Email</span>
                  </button>
                  <a
                    href={`${PROFILE.github}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors rounded-[2px] ${FOCUS_RING}`}
                  >
                    <span>All Repos</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 01 / Selected Work (Projects Index + Archive Ledger) */}
        <section id="projects" className="border-b border-[var(--rule)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  <span className="text-[var(--accent)]">01</span> / SELECTED WORK
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)] mt-1.5">
                  Featured Projects
                </h2>
              </div>
              <p className="font-mono text-xs text-[var(--muted)]">
                Select any project row to open full case study &amp; screenshots
              </p>
            </div>

            {/* Numbered Swiss Index Table */}
            <div className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
              {FEATURED_PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openProjectDrawer(project)}
                  className={`w-full text-left py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center group hover:bg-[var(--surface-alt)]/60 transition-colors cursor-pointer px-2 -mx-2 rounded-[3px] ${FOCUS_RING}`}
                >
                  {/* Number & Code */}
                  <div className="md:col-span-1 flex md:flex-col items-baseline gap-2 md:gap-0.5 font-mono">
                    <span className="text-sm font-semibold text-[var(--accent)]">{project.num}</span>
                    <span className="text-[11px] text-[var(--muted)]">{project.code}</span>
                  </div>

                  {/* Thumbnail Preview */}
                  <div className="md:col-span-3">
                    <div className="aspect-[16/10] w-full bg-[var(--surface)] border border-[var(--rule)] rounded-[3px] overflow-hidden p-1.5 flex items-center justify-center">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  {/* Title, Subtitle, Summary */}
                  <div className="md:col-span-5 space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>
                      {project.liveUrl && (
                        <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-[var(--accent)] text-[var(--accent)] rounded-[2px]">
                          Live Demo
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--muted)]">{project.subtitle}</p>
                    <p className="font-mono text-xs text-[var(--muted)] pt-1 truncate">
                      {project.tech.slice(0, 5).join(' · ')}
                    </p>
                  </div>

                  {/* Period + Action */}
                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 font-mono text-xs">
                    <span className="text-[var(--muted)]">{project.period}</span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 border border-[var(--rule)] rounded-[3px] text-[var(--ink)] group-hover:border-[var(--ink)] transition-colors">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Compact Archive Ledger */}
            <div className="mt-14">
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  ARCHIVE LEDGER — ADDITIONAL &amp; UNIVERSITY REPOSITORIES
                </h3>
                <a
                  href={`${PROFILE.github}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-mono text-xs text-[var(--ink)] hover:text-[var(--accent)] inline-flex items-center gap-1 transition-colors rounded-[2px] ${FOCUS_RING}`}
                >
                  <span>GitHub Index</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
                {ARCHIVE_PROJECTS.map((item) => (
                  <a
                    key={item.title}
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`py-3.5 grid sm:grid-cols-12 gap-2 sm:gap-4 items-baseline group hover:bg-[var(--surface-alt)]/50 transition-colors px-2 -mx-2 rounded-[2px] ${FOCUS_RING}`}
                  >
                    <div className="sm:col-span-3 font-semibold text-sm text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </div>
                    <div className="sm:col-span-2 font-mono text-xs text-[var(--muted)]">
                      {item.language}
                    </div>
                    <div className="sm:col-span-6 text-xs text-[var(--muted)] leading-relaxed">
                      {item.description}
                    </div>
                    <div className="sm:col-span-1 flex items-center sm:justify-end gap-1.5 font-mono text-xs text-[var(--muted)] group-hover:text-[var(--ink)]">
                      <span>{item.year}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 02 / Career Ledger (Work Experience) */}
        <section id="experience" className="border-b border-[var(--rule)] bg-[var(--surface)]/50">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  <span className="text-[var(--accent)]">02</span> / CAREER LEDGER
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)] mt-1.5">
                  Work Experience
                </h2>
              </div>
              <p className="text-sm text-[var(--muted)] max-w-md">
                Systems engineering, multi-client enterprise operations, and semiconductor cleanroom infrastructure.
              </p>
            </div>

            <div className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
              {EXPERIENCE.map((job) => (
                <article key={job.id} className="py-8 sm:py-10 grid lg:grid-cols-12 gap-6 lg:gap-8">
                  {/* Left Metadata Column */}
                  <div className="lg:col-span-4 space-y-2.5">
                    <div className="flex items-center gap-2.5 font-mono text-xs">
                      <span className="text-[var(--muted)]">{job.period}</span>
                      {job.current && (
                        <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-[var(--accent)] text-[var(--accent-ink)] rounded-[2px]">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                      {job.role}
                    </h3>
                    <p className="text-sm font-medium text-[var(--accent)]">
                      {job.company}
                    </p>

                    {job.subRoles && (
                      <div className="pt-2 space-y-1 font-mono text-xs text-[var(--muted)]">
                        {job.subRoles.map((sub) => (
                          <div key={sub.role} className="flex items-center justify-between max-w-xs border-b border-[var(--rule)]/70 pb-1">
                            <span className="text-[var(--ink)]">{sub.role}</span>
                            <span>{sub.period}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 font-mono text-xs text-[var(--muted)] leading-relaxed">
                      {job.tags.join(' · ')}
                    </div>
                  </div>

                  {/* Right Responsibilities Grid */}
                  <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8 gap-y-5">
                    {job.highlights.map((item) => (
                      <div key={item.title} className="space-y-1">
                        <div className="text-sm font-semibold text-[var(--ink)] flex items-baseline gap-2">
                          <span className="font-mono text-xs text-[var(--accent)]" aria-hidden="true">—</span>
                          <span>{item.title}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed pl-4">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / Academic Record (Education) */}
        <section id="education" className="border-b border-[var(--rule)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                <span className="text-[var(--accent)]">03</span> / ACADEMIC RECORD
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)] mt-1.5">
                Education
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 border-t border-b border-[var(--rule)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--rule)]">
              {EDUCATION.map((card) => (
                <div key={card.id} className="py-7 lg:py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[var(--accent)] uppercase tracking-wider">{card.badge}</span>
                      <span className="text-[var(--muted)]">{card.period}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[var(--muted)] mt-0.5">
                        {card.subtitle}
                      </p>
                    </div>

                    {card.scores && (
                      <dl className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] font-mono text-xs">
                        {card.scores.map((row) => (
                          <div key={row.label} className="py-2 flex items-center justify-between">
                            <dt className="text-[var(--muted)]">{row.label}</dt>
                            <dd className="font-semibold text-[var(--ink)]">{row.score}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {card.summary && (
                      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                        {card.summary}
                      </p>
                    )}

                    {card.highlights && (
                      <ul className="space-y-1.5 text-xs text-[var(--muted)]">
                        {card.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-baseline gap-2">
                            <span className="font-mono text-[var(--accent)]" aria-hidden="true">—</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {card.items && (
                      <div className="space-y-3">
                        {card.items.map((item) => (
                          <div key={item.label} className="space-y-0.5">
                            <div className="text-xs sm:text-sm font-semibold text-[var(--ink)]">
                              {item.label}
                            </div>
                            <p className="text-xs text-[var(--muted)] leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {card.footnote && (
                    <p className="pt-4 border-t border-[var(--rule)] font-mono text-xs text-[var(--muted)] leading-relaxed">
                      {card.footnote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / Capabilities (Skills) */}
        <section id="skills" className="border-b border-[var(--rule)] bg-[var(--surface)]/50">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                <span className="text-[var(--accent)]">04</span> / CAPABILITIES
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)] mt-1.5">
                Technical &amp; Core Skills
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 border-t border-b border-[var(--rule)] divide-y sm:divide-y-0 divide-[var(--rule)]">
              {SKILL_CATEGORIES.map((group, idx) => (
                <div
                  key={group.category}
                  className={`py-7 sm:p-7 ${idx % 2 === 0 ? 'sm:pl-0 sm:border-r border-[var(--rule)]' : 'sm:pr-0'} ${idx >= 2 ? 'sm:border-t border-[var(--rule)]' : ''}`}
                >
                  <div className="flex items-baseline gap-2.5 mb-4">
                    <span className="font-mono text-xs text-[var(--accent)]">{group.num}</span>
                    <h3 className="text-base font-bold tracking-tight text-[var(--ink)]">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-[2px] border border-[var(--rule)] bg-[var(--bg)] font-mono text-xs text-[var(--ink)]/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Contact */}
        <section id="contact">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  <span className="text-[var(--accent)]">05</span> / CONTACT
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                  Get in touch.
                </h2>
                <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl leading-relaxed">
                  For enquiries regarding systems engineering, self-hosted software, or technical collaborations, reach out by email or via GitHub.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3 font-mono text-xs">
                <button
                  type="button"
                  onClick={handleOpenEmail}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] bg-[var(--accent)] text-[var(--accent-ink)] font-medium hover:opacity-90 transition-opacity cursor-pointer ${FOCUS_RING}`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Me</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] border border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer ${FOCUS_RING}`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--muted)]" />
                      <span>{emailRevealed ? getEmail() : 'Copy Email'}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] border border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)] transition-colors ${FOCUS_RING}`}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>@{PROFILE.username}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Hairline Footer */}
      <footer className="border-t border-[var(--rule)] py-6">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[var(--muted)]">
          <div className="flex items-center gap-2">
            <span className="text-[var(--ink)]">{PROFILE.name}</span>
            <span>/</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`hover:text-[var(--ink)] transition-colors rounded-[2px] ${FOCUS_RING}`}
            >
              github.com/{PROFILE.username}
            </a>
          </div>
          <div>© {new Date().getFullYear()} {PROFILE.name}</div>
        </div>
      </footer>

      {/* In-Place Case Study Slide-Over Drawer */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex justify-end"
          onClick={closeProjectDrawer}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl h-full bg-[var(--bg)] text-[var(--ink)] border-l border-[var(--rule)] overflow-y-auto flex flex-col justify-between"
          >
            <div>
              {/* Drawer Header */}
              <div className="sticky top-0 z-10 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--rule)] px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
                <div className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                  <span className="text-[var(--accent)]">CASE STUDY {activeProject.num}</span> · {activeProject.code} · {activeProject.period}
                </div>
                <button
                  type="button"
                  onClick={closeProjectDrawer}
                  aria-label="Close case study"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--rule)] rounded-[3px] font-mono text-xs text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer ${FOCUS_RING}`}
                >
                  <span>ESC</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="px-6 sm:px-8 py-7 space-y-6">
                <div>
                  <h2
                    id="drawer-project-title"
                    className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink)]"
                  >
                    {activeProject.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--muted)] mt-1">
                    {activeProject.subtitle}
                  </p>
                </div>

                {/* Clickable Screenshot Stage */}
                <button
                  type="button"
                  onClick={() => setZoomedProject(activeProject)}
                  aria-label={`Expand ${activeProject.title} screenshot`}
                  className={`relative w-full bg-[var(--surface)] border border-[var(--rule)] rounded-[3px] p-3 flex items-center justify-center overflow-hidden group cursor-zoom-in ${FOCUS_RING}`}
                >
                  <img
                    src={activeProject.image}
                    alt={`${activeProject.title} screenshot`}
                    className="max-h-80 max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2 py-1 rounded-[2px] font-mono text-[11px] bg-[var(--bg)]/90 text-[var(--ink)] border border-[var(--rule)]">
                    <Maximize2 className="w-3 h-3" />
                    Zoom
                  </span>
                </button>

                <p className="text-sm sm:text-base text-[var(--ink)]/90 leading-relaxed">
                  {activeProject.description}
                </p>

                {/* Architecture & Highlights */}
                <div className="space-y-3 pt-2 border-t border-[var(--rule)]">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                    Architecture &amp; Key Highlights
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[var(--muted)] leading-relaxed">
                    {activeProject.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[var(--accent)] shrink-0" aria-hidden="true">—</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="space-y-2.5 pt-2 border-t border-[var(--rule)]">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                    Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] font-mono text-xs text-[var(--ink)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] border border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)] font-medium hover:opacity-90 transition-opacity ${FOCUS_RING}`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] bg-[var(--accent)] text-[var(--accent-ink)] font-medium hover:opacity-90 transition-opacity ${FOCUS_RING}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Prev / Next Footer Navigation */}
            <div className="border-t border-[var(--rule)] px-6 sm:px-8 py-4 flex items-center justify-between font-mono text-xs">
              <button
                type="button"
                onClick={() => navigateProject(-1)}
                className={`text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer rounded-[2px] px-1 py-0.5 ${FOCUS_RING}`}
              >
                ← Previous Project
              </button>
              <button
                type="button"
                onClick={() => navigateProject(1)}
                className={`text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer rounded-[2px] px-1 py-0.5 ${FOCUS_RING}`}
              >
                Next Project →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Screenshot Zoom Modal */}
      {zoomedProject && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setZoomedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="zoom-title"
            onClick={(event) => event.stopPropagation()}
            className="max-w-5xl w-full bg-[var(--bg)] border border-[var(--rule)] rounded-[3px] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[var(--rule)]">
              <div className="font-mono text-xs">
                <span id="zoom-title" className="text-[var(--ink)] font-semibold">
                  {zoomedProject.title}
                </span>
                <span className="text-[var(--muted)] ml-2">{zoomedProject.subtitle}</span>
              </div>
              <button
                type="button"
                onClick={() => setZoomedProject(null)}
                aria-label="Close zoomed screenshot"
                className={`p-1.5 border border-[var(--rule)] rounded-[3px] text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer ${FOCUS_RING}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-[var(--surface)] flex items-center justify-center">
              <img
                src={zoomedProject.image}
                alt={`${zoomedProject.title} expanded screenshot`}
                className="max-h-[80vh] max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
