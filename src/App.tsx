import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Palette,
} from 'lucide-react';
import { CompetencyMatrix } from './components/CompetencyMatrix';
import { HonorsTimeline } from './components/HonorsTimeline';
import { Navbar } from './components/Navbar';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  RESEARCH_PROJECTS,
} from './data/academicData';

export type ThemeId = 'obsidian' | 'bento' | 'paper' | 'poster';

const THEMES: { id: ThemeId; name: string; dot: string }[] = [
  { id: 'obsidian', name: 'Obsidian Studio', dot: '#38BDF8' },
  { id: 'bento', name: 'Linear Bento', dot: '#818CF8' },
  { id: 'paper', name: 'Editorial Paper', dot: '#C83E2B' },
  { id: 'poster', name: 'Monochrome Poster', dot: '#FF3355' },
];

export function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'obsidian';
    const saved = localStorage.getItem('rb-portfolio-theme-choice') as ThemeId | null;
    return saved && THEMES.some((t) => t.id === saved) ? saved : 'obsidian';
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rb-portfolio-theme-choice', theme);
  }, [theme]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      showToast(PROFILE.email);
    }
  }, [showToast]);

  return (
    <div
      id="top"
      className="min-h-dvh flex flex-col"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      <Navbar onCopyEmail={handleCopyEmail} />

      <main className="flex-1 pt-[92px] md:pt-[60px]">
        {/* ============================================================
            THEME 1: OBSIDIAN STUDIO HERO
            ============================================================ */}
        {theme === 'obsidian' && (
          <section className="bg-obsidian-grid border-b hairline-divider">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
              <div className="flex flex-col gap-10 sm:flex-row sm:items-center sm:justify-between">
                <div className="order-1 sm:order-2 mx-auto shrink-0 sm:mx-0">
                  <div
                    className="relative rounded-xl border p-2"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <img
                      src={PROFILE.photo}
                      alt={PROFILE.name}
                      className="h-44 w-40 rounded-lg object-contain sm:h-56 sm:w-48"
                      style={{ backgroundColor: '#0E131D' }}
                    />
                    <div
                      className="mt-2 flex items-center justify-between px-1 font-mono-tech text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span>UIT • DEHRADUN</span>
                      <span style={{ color: 'var(--rose)' }}>2024—2028</span>
                    </div>
                  </div>
                </div>

                <div className="order-2 sm:order-1 flex-1 min-w-0 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start font-mono-tech text-[11px]">
                    <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent-strong)' }}>
                      <MapPin className="h-3 w-3" />
                      {PROFILE.location}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>/</span>
                    <span style={{ color: 'var(--rose)' }}>TOP 1% • 9.75 CGPA</span>
                  </div>
                  <h1 className="mt-4 font-theme-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-3 text-sm font-medium sm:text-base" style={{ color: 'var(--accent-strong)' }}>
                    {PROFILE.title}
                  </p>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:mx-0" style={{ color: 'var(--text-secondary)' }}>
                    {PROFILE.researchFocus}
                  </p>
                  <HeroActions onCopyEmail={handleCopyEmail} />
                </div>
              </div>
              <AcademicLedger />
            </div>
          </section>
        )}

        {/* ============================================================
            THEME 2: LINEAR BENTO HERO
            ============================================================ */}
        {theme === 'bento' && (
          <section className="bg-bento-glow border-b hairline-divider">
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16">
              <div className="grid gap-4 lg:grid-cols-12">
                {/* Main Intro Bento Card */}
                <div className="studio-panel rounded-2xl p-6 sm:p-8 lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)' }}>
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--rose)' }} />
                      <span>3rd Year B.Tech CSE • Top 1% (9.75 CGPA)</span>
                    </div>
                    <h1 className="mt-5 font-theme-heading text-4xl font-bold tracking-tight sm:text-5xl">
                      {PROFILE.name}
                    </h1>
                    <p className="mt-2 text-base font-medium" style={{ color: 'var(--accent-strong)' }}>
                      {PROFILE.title}
                    </p>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {PROFILE.researchFocus}
                    </p>
                  </div>
                  <HeroActions onCopyEmail={handleCopyEmail} />
                </div>

                {/* Portrait Bento Card */}
                <div className="studio-panel rounded-2xl p-5 lg:col-span-4 flex flex-col items-center justify-between text-center">
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    className="h-52 w-auto rounded-xl object-contain"
                  />
                  <div className="mt-3 w-full rounded-lg border px-3 py-2 font-mono-tech text-[11px]" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}>
                    {PROFILE.location}
                  </div>
                </div>
              </div>
              <AcademicLedger />
            </div>
          </section>
        )}

        {/* ============================================================
            THEME 3: EDITORIAL PAPER HERO
            ============================================================ */}
        {theme === 'paper' && (
          <section className="bg-paper-editorial border-b hairline-divider">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
              <div className="grid gap-10 md:grid-cols-12 md:items-center">
                <div className="md:col-span-8">
                  <div className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--rose)' }}>
                    Research Curriculum Vitae • {PROFILE.location}
                  </div>
                  <h1 className="mt-3 font-theme-heading text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.02]">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-4 text-base font-medium" style={{ color: 'var(--text-primary)' }}>
                    {PROFILE.title}
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {PROFILE.researchFocus}
                  </p>
                  <HeroActions onCopyEmail={handleCopyEmail} />
                </div>

                <div className="md:col-span-4 flex justify-center md:justify-end">
                  <div className="studio-panel rounded-xl p-3">
                    <img
                      src={PROFILE.photo}
                      alt={PROFILE.name}
                      className="h-56 w-auto rounded-lg object-contain"
                      style={{ backgroundColor: 'var(--bg-subtle)' }}
                    />
                    <div className="mt-2.5 flex items-center justify-between font-mono-tech text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      <span>UIT DEHRADUN</span>
                      <span style={{ color: 'var(--rose)' }}>CGPA 9.75 / 10</span>
                    </div>
                  </div>
                </div>
              </div>
              <AcademicLedger />
            </div>
          </section>
        )}

        {/* ============================================================
            THEME 4: MONOCHROME POSTER HERO
            ============================================================ */}
        {theme === 'poster' && (
          <section className="relative border-b hairline-divider overflow-hidden">
            <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
              <p className="text-center text-sm sm:text-base font-medium" style={{ color: 'var(--text-secondary)' }}>
                👋, my name is <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Rishabh</span> and I am an
              </p>

              <div className="relative mt-4 sm:mt-8 flex flex-col items-center justify-center">
                <div
                  aria-hidden="true"
                  className="relative z-0 flex flex-col items-center text-center select-none pointer-events-none leading-[0.88]"
                >
                  <span className="font-condensed text-[3.5rem] sm:text-[6.4rem] md:text-[8.4rem] lg:text-[9.6rem] font-bold uppercase tracking-tight text-[#111111]">
                    AI Systems
                  </span>
                  <span className="font-condensed text-[3.5rem] sm:text-[6.4rem] md:text-[8.4rem] lg:text-[9.6rem] font-bold uppercase tracking-tight text-outline-dark">
                    &amp; Researcher
                  </span>
                </div>

                <div className="relative z-10 -mt-14 sm:-mt-32 md:-mt-44 lg:-mt-52 w-56 sm:w-72 md:w-80 lg:w-[360px]">
                  <div className="relative">
                    <img
                      src={PROFILE.photo}
                      alt={PROFILE.name}
                      className="w-full h-auto object-contain contrast-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24"
                      style={{
                        background:
                          'linear-gradient(to top, #FFFFFF 10%, rgba(255,255,255,0.75) 48%, transparent 100%)',
                      }}
                    />
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden sm:flex pointer-events-none select-none absolute inset-x-0 top-0 z-20 flex-col items-center text-center leading-[0.88]"
                >
                  <span className="font-condensed text-[6.4rem] md:text-[8.4rem] lg:text-[9.6rem] font-bold uppercase tracking-tight text-outline-white opacity-70">
                    AI Systems
                  </span>
                </div>
              </div>

              <div className="relative z-20 mt-4 sm:-mt-6 grid items-center gap-6 md:grid-cols-3">
                <div className="text-center md:text-left">
                  <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    based in <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Dehradun, India.</span>
                  </p>
                  <p className="mt-0.5 font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    B.Tech CSE (2024–2028) • CGPA 9.75 / 10.0
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvFilename}
                    className="inline-flex items-center gap-2 rounded px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-85"
                    style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download CV (PDF)</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded border px-4 py-2.5 text-xs font-semibold cursor-pointer"
                    style={{ borderColor: '#111111', color: '#111111', backgroundColor: '#FFFFFF' }}
                  >
                    <Copy className="h-3.5 w-3.5" style={{ color: 'var(--rose)' }} />
                    <span>Copy Email</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-1 font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  <span>MLH Winner</span>
                  <span>GEHU 1st</span>
                  <span>HIAL Finalist</span>
                </div>
              </div>
              <AcademicLedger />
            </div>
          </section>
        )}

        {/* Main Content Sections */}
        <div className="mx-auto max-w-6xl space-y-20 px-4 py-14 pb-28 sm:px-8 sm:py-16 sm:pb-28">
          {/* 01 / Education */}
          <section id="education" className="scroll-mt-24">
            <div className="border-b hairline-divider pb-5">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                01 / Academic Standing
              </div>
              <h2 className="mt-1.5 font-theme-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Education
              </h2>
            </div>

            <div className="studio-panel mt-6 rounded-lg overflow-hidden">
              {EDUCATION.map((edu, idx) => (
                <article
                  key={edu.id}
                  className="flex flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  style={{ borderTop: idx > 0 ? '1px solid var(--border-subtle)' : 'none' }}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {edu.period}
                      </span>
                      {idx === 0 && (
                        <span
                          className="font-mono-tech rounded px-1.5 py-0.5 text-[10px] uppercase"
                          style={{ backgroundColor: 'var(--rose-soft)', color: 'var(--rose)' }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-semibold sm:text-lg">{edu.degree}</h3>
                    <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {edu.institution}
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <span
                      className="font-mono-tech inline-block rounded border px-3 py-1.5 text-xs font-medium"
                      style={{
                        backgroundColor: idx === 0 ? 'var(--btn-primary-bg)' : 'var(--bg-subtle)',
                        borderColor: idx === 0 ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                        color: idx === 0 ? 'var(--btn-primary-text)' : 'var(--text-primary)',
                      }}
                    >
                      {edu.metric}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <HonorsTimeline />

          {/* 03 / Research & AI Systems */}
          <section id="research" className="scroll-mt-24">
            <div className="border-b hairline-divider pb-5">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                03 / Engineered Systems
              </div>
              <h2 className="mt-1.5 font-theme-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Research &amp; AI Systems
              </h2>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {RESEARCH_PROJECTS.map((project, idx) => (
                <article
                  key={project.id}
                  className="studio-panel studio-panel-hover rounded-lg p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        SYS—0{idx + 1}
                      </span>
                      <span
                        className="font-mono-tech rounded px-2 py-0.5 text-[10px] uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {project.domain}
                      </span>
                    </div>

                    <h3 className="mt-4 font-theme-heading text-xl font-bold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {project.summary}
                    </p>

                    <div
                      className="mt-4 rounded border px-3 py-2.5"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="font-mono-tech text-[9px] uppercase tracking-widest mb-1.5" style={{ color: 'var(--text-muted)' }}>
                        Dataflow
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[11px]">
                        {project.pipeline.map((step, sIdx) => (
                          <span key={step} className="inline-flex items-center gap-1.5">
                            <span className="font-medium">{step}</span>
                            {sIdx < project.pipeline.length - 1 && (
                              <ArrowRight
                                className="h-3 w-3 shrink-0"
                                style={{ color: sIdx === 1 ? 'var(--rose)' : 'var(--accent-strong)' }}
                              />
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded px-2 py-0.5 text-[10px]"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <CompetencyMatrix />

          {/* 05 / Experience & Teaching */}
          <section id="experience" className="scroll-mt-24">
            <div className="border-b hairline-divider pb-5">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                05 / Engineering &amp; Pedagogy
              </div>
              <h2 className="mt-1.5 font-theme-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Experience &amp; Teaching
              </h2>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {EXPERIENCE.map((exp, idx) => (
                <article key={exp.id} className="studio-panel studio-panel-hover rounded-lg p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-xs font-semibold"
                      style={{ color: idx === 0 ? 'var(--accent-strong)' : 'var(--rose)' }}
                    >
                      {exp.organization}
                    </span>
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-semibold sm:text-lg">{exp.role}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {exp.summary}
                  </p>

                  <ul
                    className="mt-4 space-y-2 border-t pt-4"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    {exp.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: idx === 0 ? 'var(--accent-strong)' : 'var(--rose)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t hairline-divider pb-20 sm:pb-16" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="text-xs break-all sm:break-normal" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              {PROFILE.name}
            </span>{' '}
            • <span className="font-mono-tech">{PROFILE.email}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <Mail className="h-3 w-3" style={{ color: 'var(--rose)' }} />
              <span>Email</span>
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded border px-2.5 py-1.5"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded border px-2.5 py-1.5"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Theme Studio Switcher */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)] overflow-x-auto no-scrollbar rounded-full border p-1.5 shadow-2xl backdrop-blur-xl"
        style={{
          backgroundColor: 'var(--bg-nav)',
          borderColor: 'var(--border-strong)',
        }}
        role="group"
        aria-label="Portfolio Theme Selector"
      >
        <div className="flex items-center gap-1 whitespace-nowrap">
          <span
            className="hidden sm:inline-flex items-center gap-1.5 pl-2.5 pr-1 font-mono-tech text-[10px] uppercase tracking-wider"
            style={{ color: 'var(--text-muted)' }}
          >
            <Palette className="h-3 w-3" />
            <span>Theme</span>
          </span>
          {THEMES.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                aria-pressed={active}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--btn-primary-bg)' : 'transparent',
                  color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                }}
              >
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: t.dot }} />
                <span>{t.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 flex items-center gap-2 rounded px-3.5 py-2.5 text-xs font-medium shadow-lg"
          style={{
            backgroundColor: 'var(--btn-primary-bg)',
            color: 'var(--btn-primary-text)',
          }}
        >
          <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--rose)' }} />
          <span className="font-mono-tech">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

function HeroActions({ onCopyEmail }: { onCopyEmail: () => void }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
      <a
        href={PROFILE.cvPath}
        download={PROFILE.cvFilename}
        className="inline-flex items-center gap-2 rounded px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90"
        style={{
          backgroundColor: 'var(--btn-primary-bg)',
          color: 'var(--btn-primary-text)',
        }}
      >
        <Download className="h-3.5 w-3.5" />
        <span>Download CV (PDF)</span>
      </a>

      <button
        type="button"
        onClick={onCopyEmail}
        className="inline-flex items-center gap-2 rounded border px-4 py-2.5 text-xs font-medium cursor-pointer"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
      >
        <Copy className="h-3.5 w-3.5" style={{ color: 'var(--rose)' }} />
        <span>Copy Email</span>
      </button>

      <a
        href={PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded border px-3.5 py-2.5 text-xs font-medium"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-secondary)',
        }}
      >
        <span>GitHub</span>
        <ExternalLink className="h-3 w-3" />
      </a>

      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded border px-3.5 py-2.5 text-xs font-medium"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-secondary)',
        }}
      >
        <span>LinkedIn</span>
        <ExternalLink className="h-3 w-3" />
      </a>
    </div>
  );
}

function AcademicLedger() {
  return (
    <div className="studio-panel mt-10 rounded-lg grid grid-cols-2 sm:grid-cols-4">
      {PROFILE.statStrip.map((stat, idx) => (
        <div
          key={stat.label}
          className={`px-4 py-4 sm:px-5 ${idx >= 2 ? 'border-t sm:border-t-0' : ''} ${
            idx % 2 === 1 ? 'border-l' : ''
          } ${idx === 2 ? 'sm:border-l' : ''}`}
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span
            className="font-mono-tech text-[10px] uppercase tracking-wider"
            style={{ color: idx % 2 === 0 ? 'var(--accent-strong)' : 'var(--rose)' }}
          >
            {stat.monoBadge}
          </span>
          <div className="mt-1 font-mono-tech text-xl font-semibold sm:text-2xl">
            {stat.value}
          </div>
          <div className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
