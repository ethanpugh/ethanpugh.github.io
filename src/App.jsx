import { useState, useEffect, useRef } from 'react'
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Copy,
  Check,
  Sun,
  Moon,
  Terminal,
  Server,
  Code2,
  Cloud,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Award,
  Sparkles,
  Menu,
  X,
  ArrowUpRight,
  Cpu,
  Maximize2,
} from 'lucide-react'
import {
  PROFILE,
  EXPERIENCE,
  FEATURED_PROJECTS,
  ARCHIVE_PROJECTS,
  EDUCATION,
  SKILL_CATEGORIES,
} from './data/portfolioData'

const ICON_MAP = {
  Server,
  Code2,
  Cloud,
  ShieldCheck,
}

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950'

const getEmail = () => `${PROFILE.emailParts.user}@${PROFILE.emailParts.domain}`

function ProjectVisualPreview({ project, onExpand }) {
  return (
    <button
      type="button"
      onClick={() => onExpand(project)}
      aria-label={`Expand ${project.title} screenshot`}
      className={`relative w-full h-56 sm:h-64 bg-slate-100 dark:bg-slate-900/90 flex items-center justify-center p-4 overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 group cursor-zoom-in text-left ${FOCUS_RING}`}
    >
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        className="max-h-full max-w-full object-contain rounded-lg shadow-md ring-1 ring-slate-900/10 dark:ring-white/10 transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.03]"
        loading="lazy"
      />
      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900/80 text-white dark:bg-slate-950/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none">
        <Maximize2 className="w-3.5 h-3.5" />
        Expand
      </span>
    </button>
  )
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
  const [lightboxProject, setLightboxProject] = useState(null)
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
    if (!mobileMenuOpen && !lightboxProject) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        setLightboxProject(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen, lightboxProject])

  useEffect(() => {
    if (!lightboxProject) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [lightboxProject])

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current)
      }
    }
  }, [])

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
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-teal-600 focus:text-white focus:text-sm focus:font-semibold ${FOCUS_RING}`}
      >
        Skip to main content
      </a>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a
            href="#top"
            className={`flex items-center gap-3 group rounded-xl p-1 -ml-1 ${FOCUS_RING}`}
            aria-label="Ethan Pugh Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-sm shadow-sm shadow-teal-500/20 group-hover:scale-105 transition-transform">
              EP
            </div>
            <div>
              <span className="font-bold tracking-tight text-slate-900 dark:text-white block leading-none">
                {PROFILE.name}
              </span>
              <span className="font-mono text-xs text-teal-600 dark:text-teal-400">
                @{PROFILE.username}
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70 transition-colors ${FOCUS_RING}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/80 transition-colors ${FOCUS_RING}`}
              aria-label="GitHub Profile"
              title="GitHub (@ethanpugh)"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/80 transition-colors ${FOCUS_RING}`}
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className={`p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/80 transition-colors cursor-pointer ${FOCUS_RING}`}
              aria-label="Toggle colour theme"
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/80 cursor-pointer ${FOCUS_RING}`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1 shadow-lg"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900 ${FOCUS_RING}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* Hero / About Section */}
        <section
          id="about"
          className="relative overflow-hidden bg-grid-pattern border-b border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[320px] bg-teal-500/10 dark:bg-teal-500/15 blur-3xl rounded-full pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                  <span className="w-2 h-2 rounded-full bg-teal-500 motion-safe:animate-pulse" />
                  <span>{PROFILE.currentRole}</span>
                </div>

                <div className="space-y-3">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Hi, I&apos;m{' '}
                    <span className="bg-gradient-to-r from-teal-600 to-cyan-500 dark:from-teal-400 dark:to-cyan-300 bg-clip-text text-transparent">
                      {PROFILE.name}
                    </span>
                  </h1>
                  <p className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
                    {PROFILE.title}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  {PROFILE.summary}
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#projects"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-teal-600 hover:bg-teal-500 text-white shadow-sm shadow-teal-600/20 transition-all ${FOCUS_RING}`}
                  >
                    <FolderGit2 className="w-4 h-4" />
                    Explore Projects
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-100 dark:border-slate-800 transition-all ${FOCUS_RING}`}
                  >
                    <Github className="w-4 h-4" />
                    github.com/{PROFILE.username}
                    <ArrowUpRight className="w-4 h-4 text-slate-400" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs sm:text-sm bg-slate-100 hover:bg-slate-200/80 text-slate-700 dark:bg-slate-900/90 dark:hover:bg-slate-800 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 transition-all cursor-pointer ${FOCUS_RING}`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">Email Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-slate-400" />
                        <span>{emailRevealed ? getEmail() : 'Copy Email'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Profile Card / Terminal Summary */}
              <div className="lg:col-span-4">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-900/5 p-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      width="64"
                      height="64"
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl object-cover ring-2 ring-teal-500/40"
                    />
                    <div>
                      <h2 className="font-bold text-lg text-slate-900 dark:text-white">
                        {PROFILE.name}
                      </h2>
                      <p className="font-mono text-xs text-teal-600 dark:text-teal-400">
                        @{PROFILE.username}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {PROFILE.credentials}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-950 text-slate-200 p-4 font-mono text-xs space-y-2 border border-slate-800">
                    <div className="flex items-center gap-1.5 text-slate-400 pb-1 border-b border-slate-800/80">
                      <Terminal className="w-3.5 h-3.5 text-teal-400" />
                      <span>ethanpugh@portfolio:~</span>
                    </div>
                    <div>
                      <span className="text-teal-400">$</span> whoami
                      <div className="text-slate-300 pl-3">
                        {PROFILE.title}
                      </div>
                    </div>
                    <div>
                      <span className="text-teal-400">$</span> stack --primary
                      <div className="text-slate-300 pl-3">
                        C# • React • Node/SQLite • Docker • PowerShell
                      </div>
                    </div>
                    <div>
                      <span className="text-teal-400">$</span> education
                      <div className="text-emerald-400 pl-3">
                        BSc Computer Science (1st Class Hons)
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs text-slate-500 dark:text-slate-400">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors rounded-md px-1 py-0.5 ${FOCUS_RING}`}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      LinkedIn Profile
                    </a>
                    <button
                      type="button"
                      onClick={handleOpenEmail}
                      className={`inline-flex items-center gap-1.5 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors cursor-pointer rounded-md px-1 py-0.5 ${FOCUS_RING}`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Send Email
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Highlights Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
              {PROFILE.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/90 p-5 hover:border-teal-500/40 transition-colors"
                >
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </div>
                  <div className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {item.subtext}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work Experience Section */}
        <section
          id="experience"
          className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
                  <Briefcase className="w-4 h-4" />
                  Career Progression
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Work Experience
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
                Proven track record across mission-critical systems, multi-client enterprise operations, and semiconductor cleanroom infrastructure.
              </p>
            </div>

            <div className="space-y-8 relative before:absolute before:top-4 before:bottom-4 before:left-4 sm:before:left-6 before:-translate-x-1/2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {EXPERIENCE.map((job) => (
                <div key={job.id} className="relative pl-11 sm:pl-16">
                  {/* Timeline Node */}
                  <div
                    className={`absolute left-4 sm:left-6 -translate-x-1/2 top-6 w-4 h-4 rounded-full border-2 ${
                      job.current
                        ? 'bg-teal-500 border-teal-200 dark:border-teal-900 ring-4 ring-teal-500/20'
                        : 'bg-white dark:bg-slate-900 border-slate-400 dark:border-slate-600'
                    }`}
                  />

                  <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-8 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800/80">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                            {job.role}
                          </h3>
                          {job.current && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-base font-medium text-teal-600 dark:text-teal-400 mt-0.5">
                          {job.company}
                        </p>
                        {job.subRoles && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {job.subRoles.map((sub) => (
                              <span
                                key={sub.role}
                                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
                              >
                                <span className="font-semibold">{sub.role}</span>
                                <span className="text-slate-400">•</span>
                                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                  {sub.period}
                                </span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <span className="font-mono text-xs sm:text-sm px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 self-start sm:self-center shrink-0">
                        {job.period}
                      </span>
                    </div>

                    {/* Role Highlights Grid */}
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4 mt-5">
                      {job.highlights.map((item) => (
                        <div
                          key={item.title}
                          className="border-l-2 border-teal-500/35 dark:border-teal-400/30 pl-3.5 py-0.5 hover:border-teal-500 transition-colors"
                        >
                          <div className="font-semibold text-sm text-slate-900 dark:text-slate-100 leading-snug">
                            {item.title}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tech / Competency Tags */}
                    <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects & Archive Section */}
        <section
          id="projects"
          className="py-16 sm:py-24 bg-slate-100/60 dark:bg-slate-900/30 border-b border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
                  <Sparkles className="w-4 h-4" />
                  Open Source &amp; Engineering
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Featured Projects
                </h2>
              </div>
              <a
                href={`${PROFILE.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-teal-400 hover:underline rounded-md px-1 py-0.5 ${FOCUS_RING}`}
              >
                View all repositories on GitHub
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* 2x2 Featured Projects Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {FEATURED_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-500/40 transition-all flex flex-col"
                >
                  <ProjectVisualPreview project={project} onExpand={setLightboxProject} />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-teal-600 dark:text-teal-400">
                        <span>{project.category}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {project.period}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {project.title}
                        </h3>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.description}
                      </p>

                      <ul className="space-y-2 pt-1">
                        {project.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col gap-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`self-start inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-teal-600 dark:bg-slate-800 dark:hover:bg-teal-600 transition-colors shrink-0 ${FOCUS_RING}`}
                      >
                        <Github className="w-4 h-4" />
                        Source Code
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Compact Project Archive */}
            <div className="mt-14">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-teal-500" />
                  Additional Repositories &amp; University Archive
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ARCHIVE_PROJECTS.map((item) => (
                  <a
                    key={item.title}
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 hover:border-teal-500/50 transition-all flex flex-col justify-between ${FOCUS_RING}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                          {item.title}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-teal-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                      <div className="text-xs font-mono text-teal-600 dark:text-teal-400 mt-1">
                        {item.language} • {item.year}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section
          id="education"
          className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
                <GraduationCap className="w-4 h-4" />
                Academic Background
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Education
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {EDUCATION.map((card) => (
                <div
                  key={card.id}
                  className={`rounded-2xl p-6 sm:p-7 border flex flex-col justify-between ${
                    card.featured
                      ? 'bg-gradient-to-b from-teal-500/5 to-transparent bg-white dark:bg-slate-900 border-teal-500/40 shadow-sm'
                      : 'bg-white dark:bg-slate-900/80 border-slate-200/90 dark:border-slate-800/90 shadow-sm'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                        {card.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {card.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {card.title}
                      </h3>
                      <p className="text-sm font-semibold text-teal-600 dark:text-teal-400 mt-1">
                        {card.subtitle}
                      </p>
                    </div>

                    {card.scores && (
                      <div className="space-y-2 pt-2">
                        {card.scores.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between text-xs sm:text-sm py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200/60 dark:border-slate-800/80"
                          >
                            <span className="text-slate-700 dark:text-slate-300 font-medium">
                              {row.label}
                            </span>
                            <span className="font-mono font-bold text-teal-600 dark:text-teal-400">
                              {row.score}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {card.summary && (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                        {card.summary}
                      </p>
                    )}

                    {card.highlights && (
                      <ul className="space-y-2 pt-1">
                        {card.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {card.items && (
                      <div className="space-y-2.5 pt-1">
                        {card.items.map((item) => (
                          <div
                            key={item.label}
                            className="border-l-2 border-teal-500/35 dark:border-teal-400/30 pl-3 py-0.5"
                          >
                            <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {item.label}
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {card.footnote && (
                    <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2 leading-relaxed">
                      <Award className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                      <span>{card.footnote}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical & Core Skills Section */}
        <section
          id="skills"
          className="py-16 sm:py-24 bg-slate-100/60 dark:bg-slate-900/30 border-b border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
                <Code2 className="w-4 h-4" />
                Capabilities &amp; Tooling
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Technical &amp; Core Skills
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {SKILL_CATEGORIES.map((group) => {
                const IconComponent = ICON_MAP[group.icon] || Server
                return (
                  <div
                    key={group.category}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-600 dark:text-teal-400">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-100 text-slate-800 dark:bg-slate-800/90 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-br from-white via-slate-50 to-teal-50/80 text-slate-900 border border-slate-200/90 shadow-xl shadow-slate-900/5 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950 dark:text-white dark:border-slate-800 dark:shadow-2xl p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-teal-500/10 dark:bg-teal-500/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-2xl space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-teal-500/10 text-teal-700 border border-teal-500/20 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30">
                  <Mail className="w-3.5 h-3.5" />
                  Get In Touch
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Let&apos;s connect.
                </h2>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  Whether you have a question about my engineering experience, self-hosted projects, or potential opportunities, feel free to reach out via email or connect on GitHub and LinkedIn.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleOpenEmail}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-teal-600 hover:bg-teal-500 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950 transition-colors cursor-pointer ${FOCUS_RING}`}
                  >
                    <Mail className="w-4 h-4" />
                    Email Me
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs sm:text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-700 transition-colors cursor-pointer ${FOCUS_RING}`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-300">Copied to clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-slate-400" />
                        <span>{emailRevealed ? getEmail() : 'Click to copy email'}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-800 dark:text-white dark:border-slate-700 transition-colors ${FOCUS_RING}`}
                  >
                    <Github className="w-4 h-4" />
                    @{PROFILE.username}
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-800 dark:text-white dark:border-slate-700 transition-colors ${FOCUS_RING}`}
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-8 bg-white/50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {PROFILE.name}
            </span>
            <span>•</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`font-mono hover:text-teal-600 dark:hover:text-teal-400 rounded px-1 ${FOCUS_RING}`}
            >
              github.com/{PROFILE.username}
            </a>
          </div>
          <div>
            Built with React, Vite &amp; Tailwind CSS • © {new Date().getFullYear()} {PROFILE.name}
          </div>
        </div>
      </footer>

      {/* Project Screenshot Lightbox Modal */}
      {lightboxProject && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            onClick={(event) => event.stopPropagation()}
            className="max-w-5xl w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 id="lightbox-title" className="text-base font-bold text-slate-900 dark:text-white">
                  {lightboxProject.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lightboxProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close screenshot preview"
                className={`p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer ${FOCUS_RING}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
              <img
                src={lightboxProject.image}
                alt={`${lightboxProject.title} expanded screenshot`}
                className="max-h-[78vh] max-w-full object-contain rounded-xl shadow-lg ring-1 ring-slate-900/10 dark:ring-white/10"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
