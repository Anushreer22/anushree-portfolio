import { useState, useEffect } from 'react'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Download, Sparkles, Code2, Terminal, Braces, Send, Check, Copy,
  BriefcaseBusiness, GraduationCap, GitPullRequest, Heart
} from 'lucide-react'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import ProjectCard from './components/ProjectCard'
import ContactForm from './components/ContactForm'
import { skills, projects as defaultProjects, experience, achievements } from './data/portfolio'
import { fetchProjects } from './services/api'

export default function App() {
  const [filter, setFilter] = useState('All')
  const [copied, setCopied] = useState(false)
  const [projectsList, setProjectsList] = useState(defaultProjects)

  // 1. Fetch backend projects if configured
  useEffect(() => {
    if (import.meta.env.VITE_USE_PROJECTS_API === 'true') {
      fetchProjects().then((apiProjects) => {
        if (apiProjects && Array.isArray(apiProjects) && apiProjects.length > 0) {
          setProjectsList(apiProjects)
        }
      })
    }
  }, [])

  // 2. Interactive runtime handlers matching reference
  useEffect(() => {
    // A. Header solid on scroll
    const headerEl = document.getElementById('header')
    const updateHeader = () => {
      if (headerEl) {
        headerEl.classList.toggle('is-solid', window.scrollY > 24)
      }
    }
    window.addEventListener('scroll', updateHeader, { passive: true })
    updateHeader()

    // B. Active navigation highlight
    const navLinks = [...document.querySelectorAll('.header__nav a')]
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`)
            })
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )

    navLinks.forEach((link) => {
      const target = document.querySelector(link.getAttribute('href'))
      if (target) sectionObserver.observe(target)
    })

    // C. Scroll reveal animations
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            revealObserver.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))

    // D. Stat number counter animation (cubic easing over 1400ms)
    const animateCount = (el) => {
      const targetValue = parseFloat(el.dataset.to)
      const decimals = parseInt(el.dataset.dec || '0', 10)
      const duration = 1400
      const startTime = performance.now()

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = (targetValue * eased).toFixed(decimals)
        if (progress < 1) {
          requestAnimationFrame(step)
        }
      }
      requestAnimationFrame(step)
    }

    const statObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.count').forEach(animateCount)
            statObserver.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.4 }
    )
    document.querySelectorAll('.stat').forEach((el) => statObserver.observe(el))

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener('scroll', updateHeader)
      sectionObserver.disconnect()
      revealObserver.disconnect()
      statObserver.disconnect()
    }
  }, [])

  // 3. Project Rail and Dots pagination logic
  useEffect(() => {
    const rail = document.getElementById('rail')
    const dotsContainer = document.getElementById('dots')
    if (!rail || !dotsContainer) return

    dotsContainer.innerHTML = ''
    const cards = [...rail.querySelectorAll('.proj')]
    if (cards.length === 0) return

    cards.forEach((card, index) => {
      const btn = document.createElement('button')
      btn.setAttribute('aria-label', `Project ${index + 1}`)
      if (index === 0) btn.classList.add('is-active')
      btn.addEventListener('click', () => {
        card.scrollIntoView({
          behavior: 'smooth',
          inline: 'start',
          block: 'nearest',
        })
      })
      dotsContainer.appendChild(btn)
    })

    const dotButtons = [...dotsContainer.children]
    const handleRailScroll = () => {
      if (!cards[0]) return
      const cardWidth = cards[0].offsetWidth + 24
      const activeIdx = Math.round(rail.scrollLeft / cardWidth)
      dotButtons.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === Math.min(activeIdx, cards.length - 1))
      })
    }

    rail.addEventListener('scroll', handleRailScroll, { passive: true })
    return () => {
      rail.removeEventListener('scroll', handleRailScroll)
    }
  }, [filter, projectsList])

  const categories = ['All', 'Full Stack', 'AI / ML', 'AI Agents']
  const filteredProjects = projectsList.filter((p) => {
    if (filter === 'All') return true
    if (filter === 'Full Stack') return /FULL STACK|APIs/.test(p.category)
    if (filter === 'AI / ML') return /AI · HEALTHCARE|DATA · AI|GENAI/.test(p.category)
    return /AI AGENTS/.test(p.category)
  })

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('anushreer695@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:anushreer695@gmail.com'
    }
  }

  const tickerItems = [
    'FULL-STACK DEVELOPER',
    'AI & AGENTIC SYSTEMS',
    'OPEN SOURCE CONTRIBUTOR (GSSoC TOP 1%)',
    'POSTGRESQL & PRISMA',
    'RESPONSIBLE GENAI',
    'AVAILABLE FOR INTERNSHIPS 2026',
    'BENGALURU, INDIA',
  ]

  return (
    <div className="site-shell">
      {/* == TICKER == */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={idx}>
              {item} <i className="ticker__bullet">✳</i>
            </span>
          ))}
        </div>
      </div>

      {/* ── HEADER ── */}
      <Navbar />

      <main id="top">
        {/* ── HERO ── */}
        <section className="hero shell">
          <div className="hero__meta reveal">
            <span className="pill pill--lime">
              <span className="status-dot" /> OPEN TO INTERNSHIP ROLES
            </span>
            <span className="hero__location">
              <MapPin size={14} /> BENGALURU, INDIA // 2026
            </span>
          </div>

          <div className="hero__layout">
            <div className="hero__content">
              <p className="hero__kicker reveal">HEY, I'M ANUSHREE <span>✳</span></p>
              <h1 className="hero__word reveal">
                <span>I BUILD THINGS</span><br />
                <span className="text-lime">FOR THE REAL WORLD.</span>
              </h1>
              <p className="hero__description reveal">
                AI &amp; ML engineering student, full-stack engineer, and open-source contributor.
                I turn complex requirements into clean, scalable, high-impact systems.
              </p>

              <div className="hero__cta reveal">
                <a className="pill pill--lime pill--big" href="#work">
                  EXPLORE WORK <ArrowUpRight size={18} />
                </a>
                <a className="pill pill--ghost pill--big" href="/Anushree_Resume.pdf" target="_blank" rel="noreferrer">
                  VIEW RESUME <Download size={18} />
                </a>
              </div>

              <div className="hero__socials reveal">
                <a href="https://github.com/Anushreer22" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a href="https://linkedin.com/in/anushree-r-a05467374" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href="mailto:anushreer695@gmail.com" aria-label="Email">
                  <Mail size={18} />
                </a>
                <span className="social-divider" />
                <span className="hero__status">STATUS // ONLINE &amp; SHIPPING</span>
              </div>
            </div>

            <div className="hero__visual reveal">
              <div className="hero__circle">
                <img src="/Anushree_Profile_Picture.png" alt="Anushree R" />
                <div className="hero__circle-glow" />
              </div>
              <div className="floating-badge badge--pr">
                <GitPullRequest size={16} />
                <span>
                  <b>191 MERGED PRS</b>
                  <small>GSSoC 2026 · Top 1% Global</small>
                </span>
              </div>
              <div className="floating-badge badge--code">
                <Code2 size={16} />
                <span>
                  <b>FULL-STACK + AI</b>
                  <small>Node · React · Prisma · Python</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS COUNTER ── */}
        <section className="stats-section shell">
          <div className="stats-grid">
            <div className="stat reveal">
              <div className="stat__num">
                <span className="count" data-to="191">0</span>
              </div>
              <div className="stat__label">MERGED PULL REQUESTS</div>
              <div className="stat__sub">GSSoC 2026 · Ranked #132 Globally (Top 1%)</div>
            </div>

            <div className="stat reveal">
              <div className="stat__num">
                <span className="count" data-to="11">0</span>
              </div>
              <div className="stat__label">OPEN-SOURCE REPOS</div>
              <div className="stat__sub">Cross-project contributions &amp; code reviews</div>
            </div>

            <div className="stat reveal">
              <div className="stat__num">
                <span className="count" data-to="100">0</span>
                <span className="stat__plus">+</span>
              </div>
              <div className="stat__label">LEETCODE PROBLEMS</div>
              <div className="stat__sub">Data structures &amp; algorithmic problem solving</div>
            </div>

            <div className="stat reveal">
              <div className="stat__num">
                <span className="count" data-to="8.98" data-dec="2">0.00</span>
                <span className="stat__plus">/10</span>
              </div>
              <div className="stat__label">CGPA // ACADEMICS</div>
              <div className="stat__sub">B.E. in Artificial Intelligence &amp; Machine Learning</div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="section shell about-section" id="about">
          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title={<>CURIOUS MIND.<br /><span className="text-lime">BUILDER'S MINDSET.</span></>}
            description="I enjoy the space where engineering rigor, AI systems, and real-world utility meet."
            number="01"
          />

          <div className="about-grid">
            <div className="about-story reveal">
              <p className="lead-copy">
                I'm an AI &amp; ML engineering student at <strong>NMIT, Bengaluru</strong>, graduating in 2028.
                I like taking ideas from an early napkin sketch to reliable, production-ready software.
              </p>
              <p>
                From building full-stack platforms and AI-powered workflows to contributing across 11 open-source codebases,
                I learn by shipping, benchmarking, and iterating. I care about clean architecture, parameter security,
                and software that genuinely solves a real user problem.
              </p>
              <p>
                Currently deepening my foundations in scalable distributed systems, database query optimization,
                and autonomous multi-agent pipelines.
              </p>
              <a className="text-link" href="#contact">
                HAVE A CHALLENGE IN MIND? <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="about-side reveal">
              <div className="about-note">
                <Sparkles size={20} className="text-lime" />
                <div>
                  <b>CORE MOTIVATION</b>
                  <p>Turning “what if?” into a robust working service — and then making it fast and secure.</p>
                </div>
              </div>

              <div className="about-credo">
                <div className="credo-item">
                  <span className="credo-bullet">01</span>
                  <span><strong>Design with intention:</strong> Clean APIs, typed schemas, and safe defaults.</span>
                </div>
                <div className="credo-item">
                  <span className="credo-bullet">02</span>
                  <span><strong>Learn in public:</strong> Peer review, open collaboration, and reproducible builds.</span>
                </div>
                <div className="credo-item">
                  <span className="credo-bullet">03</span>
                  <span><strong>Build for impact:</strong> Focus on tools that save time or simplify reality.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WORK & PROJECT RAIL ── */}
        <section className="section shell work-section" id="work">
          <SectionHeading
            eyebrow="SELECTED PROJECTS"
            title={<>LESS TALKING.<br /><span className="text-lime">MORE BUILDING.</span></>}
            description="Explore selected projects across full-stack engineering, AI, agentic systems, and data pipelines."
            number="02"
          />

          <div className="filter-row reveal" role="group" aria-label="Filter projects">
            {categories.map((c) => (
              <button
                key={c}
                className={filter === c ? 'filter-chip active' : 'filter-chip'}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
            <span className="filter-count">
              {filteredProjects.length.toString().padStart(2, '0')} PROJECTS FOUND
            </span>
          </div>

          {/* Project Rail */}
          <div id="rail" className="project-rail">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>

          {/* Dots Indicator */}
          <div id="dots" className="rail-dots" />

          <p className="project-footnote">
            <span className="footnote-dot" /> SWIPE OR CLICK DOTS TO BROWSE PROJECTS // ALL PROJECTS SEEDED WITH VERIFIED METRICS
          </p>
        </section>

        {/* ── EXPERIENCE ── */}
        <section className="section experience-section" id="experience">
          <div className="shell">
            <SectionHeading
              eyebrow="WHERE I'VE GROWN"
              title={<>EXPERIENCE THAT<br /><span className="text-lime">KEEPS ME LEARNING.</span></>}
              description="Collaborating with remote teams, shipping through reviews, and building in public."
              number="03"
            />

            <div className="experience-layout">
              <div className="experience-intro reveal">
                <div className="experience-icon">
                  <BriefcaseBusiness size={24} />
                </div>
                <p>
                  Good engineering is more than writing syntax. It's asking the right questions,
                  communicating clearly with maintainers, and taking ownership of edge cases.
                </p>
                <div className="experience-side-label">RECORD // 2024—2026</div>
              </div>

              <div className="timeline">
                {experience.map((e, i) => (
                  <div key={e.role} className="timeline-item reveal">
                    <div className="timeline-marker">
                      {i === 0 ? <GitPullRequest size={16} /> : <BriefcaseBusiness size={16} />}
                    </div>
                    <div className="timeline-date">{e.date}</div>
                    <h3>{e.role}</h3>
                    <div className="timeline-company">{e.company}</div>
                    <p>{e.description}</p>
                    <ul>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section className="section shell skills-section" id="skills">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title={<>TOOLS ARE TOOLS.<br /><span className="text-lime">IDEAS ARE THE POINT.</span></>}
            description="The technologies and frameworks I use to engineer scalable, reliable products."
            number="04"
          />

          <div className="skills-grid">
            {skills.map((s, i) => (
              <div key={s.title} className="skill-card reveal">
                <div className="skill-card-head">
                  <span className="skill-icon">
                    {[<Braces size={18} key="0" />, <Code2 size={18} key="1" />, <Terminal size={18} key="2" />, <Sparkles size={18} key="3" />][i]}
                  </span>
                  <span className="skill-index">0{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <div className="skill-tags">
                  {s.items.map((item) => (
                    <span key={item} className="pill pill--ghost pill--sm">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── BEYOND ── */}
        <section className="section shell beyond-section">
          <div className="beyond-card reveal">
            <div className="beyond-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> OUTSIDE THE EDITOR</span>
              <h2>ALWAYS LEARNING.<br /><span className="text-lime">ALWAYS CURIOUS.</span></h2>
              <p>
                Sharpening algorithmic intuition with LeetCode, exploring multi-agent architectures,
                and building things that matter.
              </p>
            </div>
            <div className="beyond-badges">
              <span><GraduationCap size={18} /> AI &amp; ML @ NMIT</span>
              <span><GitPullRequest size={18} /> GSSoC Top 1%</span>
              <span><Code2 size={18} /> 100+ LeetCode DSA</span>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="section shell contact-section" id="contact">
          <SectionHeading
            eyebrow="HAVE SOMETHING IN MIND?"
            title={<>LET'S MAKE<br /><span className="text-lime">IT HAPPEN.</span></>}
            description="Open to internship opportunities, meaningful engineering collaborations, and tough problems."
            number="05"
          />

          <div className="contact-grid">
            <div className="contact-copy reveal">
              <p>
                The best projects start with an open conversation. If you're building something exciting
                or looking for an engineer with high curiosity and ownership, my inbox is open.
              </p>

              <button className="email-copy" onClick={copyEmail}>
                <span className="email-icon"><Mail size={20} /></span>
                <span>
                  <small>DROP A DIRECT NOTE</small>
                  <b>anushreer695@gmail.com</b>
                </span>
                <span className="copy-icon">{copied ? <Check size={18} /> : <Copy size={18} />}</span>
              </button>

              <div className="contact-socials">
                <a href="https://github.com/Anushreer22" target="_blank" rel="noreferrer">
                  <Github size={18} /> GitHub <ArrowUpRight size={14} />
                </a>
                <a href="https://linkedin.com/in/anushree-r-a05467374" target="_blank" rel="noreferrer">
                  <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="reveal">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="footer shell">
        <a className="footer-brand" href="#top">
          <span className="brand-mark">A<span className="text-lime">.</span></span>
          <span className="brand-name">ANUSHREE R // DEVELOPER</span>
        </a>
        <span className="footer-note">DESIGNED WITH INTENTION // BUILT FOR THE REAL WORLD</span>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
        <span className="footer-copy">© {new Date().getFullYear()} ANUSHREE R <Heart size={13} className="text-lime" /></span>
      </footer>
    </div>
  )
}
