import { useCallback, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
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

export function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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
    <div id="top" className="min-h-dvh flex flex-col">
      <Navbar onCopyEmail={handleCopyEmail} />

      <main className="flex-1 pt-[88px] md:pt-[57px]">
        {/* Editorial Hero Masthead */}
        <section className="hero-atmosphere border-b hairline-divider">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20">
            <div className="flex flex-col gap-10 sm:flex-row sm:items-center sm:justify-between">
              {/* Portrait with precision corner registration ticks */}
              <div className="order-1 sm:order-2 mx-auto shrink-0 sm:mx-0">
                <div className="portrait-shell rounded-lg">
                  <span className="portrait-tick portrait-tick-tl" />
                  <span className="portrait-tick portrait-tick-tr" />
                  <span className="portrait-tick portrait-tick-bl" />
                  <span className="portrait-tick portrait-tick-br" />
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    className="h-40 w-40 rounded object-cover object-top sm:h-48 sm:w-48 lg:h-56 lg:w-56"
                  />
                  <div
                    className="mt-1.5 flex items-center justify-between px-1.5 py-1 font-mono-tech text-[10px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span>UIT • DEHRADUN</span>
                    <span style={{ color: 'var(--rose)' }}>2024—2028</span>
                  </div>
                </div>
              </div>

              {/* Left Masthead */}
              <div className="order-2 sm:order-1 flex-1 min-w-0 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start font-mono-tech text-[11px]">
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: 'var(--accent-strong)' }}
                  >
                    <MapPin className="h-3 w-3" />
                    {PROFILE.location}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>/</span>
                  <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--rose)' }}>
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--rose)' }}
                    />
                    TOP 1% ACADEMIC STANDING
                  </span>
                </div>

                <h1
                  className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {PROFILE.name}
                </h1>
                <p
                  className="mt-3 text-sm font-medium sm:text-base"
                  style={{ color: 'var(--accent-strong)' }}
                >
                  {PROFILE.title}
                </p>
                <p
                  className="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:mx-0"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {PROFILE.researchFocus}
                </p>

                {/* Action Row */}
                <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvFilename}
                    className="inline-flex items-center gap-2 rounded px-4 py-2.5 text-xs font-semibold tracking-wide transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: '#FFFFFF',
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download CV (PDF)</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded px-4 py-2.5 text-xs font-medium transition-colors hover:border-white/25 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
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
                    className="inline-flex items-center gap-1.5 rounded px-3.5 py-2.5 text-xs font-medium transition-colors hover:border-white/25"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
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
                    className="inline-flex items-center gap-1.5 rounded px-3.5 py-2.5 text-xs font-medium transition-colors hover:border-white/25"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Unified Hairline Academic Ledger */}
            <div className="studio-panel mt-10 rounded-lg grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
              {PROFILE.statStrip.map((stat, idx) => (
                <div key={stat.label} className="px-4 py-4 sm:px-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-[10px] uppercase tracking-wider"
                      style={{ color: idx % 2 === 0 ? 'var(--accent-strong)' : 'var(--rose)' }}
                    >
                      {stat.monoBadge}
                    </span>
                  </div>
                  <div
                    className="mt-1.5 font-mono-tech text-xl font-semibold sm:text-2xl tabular-nums"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="mt-0.5 text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl space-y-20 px-4 py-14 sm:px-6 sm:py-16">
          {/* 01 / Education */}
          <section id="education" className="scroll-mt-24">
            <div className="border-b hairline-divider pb-5">
              <div
                className="font-mono-tech text-[11px] uppercase tracking-widest"
                style={{ color: 'var(--accent-strong)' }}
              >
                01 / Academic Standing
              </div>
              <h2
                className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Education
              </h2>
            </div>

            <div className="studio-panel mt-6 rounded-lg divide-y divide-white/[0.06]">
              {EDUCATION.map((edu, idx) => (
                <article
                  key={edu.id}
                  className="flex flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="font-mono-tech text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {edu.period}
                      </span>
                      {idx === 0 && (
                        <span
                          className="font-mono-tech rounded px-1.5 py-0.5 text-[10px] uppercase"
                          style={{
                            backgroundColor: 'var(--rose-soft)',
                            color: 'var(--rose)',
                          }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    <h3
                      className="mt-1 text-base font-semibold sm:text-lg"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {edu.degree}
                    </h3>
                    <p
                      className="mt-0.5 text-xs sm:text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {edu.institution}
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <span
                      className="font-mono-tech inline-block rounded border px-3 py-1.5 text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: idx === 0 ? 'var(--accent-border)' : 'var(--border-subtle)',
                        color: idx === 0 ? 'var(--accent-strong)' : 'var(--text-primary)',
                      }}
                    >
                      {edu.metric}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 02 / Hackathon Honors */}
          <HonorsTimeline />

          {/* 03 / Research & AI Systems */}
          <section id="research" className="scroll-mt-24">
            <div className="border-b hairline-divider pb-5">
              <div
                className="font-mono-tech text-[11px] uppercase tracking-widest"
                style={{ color: 'var(--accent-strong)' }}
              >
                03 / Engineered Systems
              </div>
              <h2
                className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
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
                      <span
                        className="font-mono-tech text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        SYS—0{idx + 1}
                      </span>
                      <span
                        className="font-mono-tech rounded px-2 py-0.5 text-[10px] uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent-strong)',
                          border: '1px solid var(--accent-border)',
                        }}
                      >
                        {project.domain}
                      </span>
                    </div>

                    <h3
                      className="mt-4 text-xl font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="mt-1 text-xs font-medium"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {project.subtitle}
                    </p>
                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.summary}
                    </p>

                    {/* Architectural Pipeline Strip */}
                    <div
                      className="mt-4 rounded border px-3 py-2.5"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div
                        className="font-mono-tech text-[9px] uppercase tracking-widest mb-1.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Dataflow
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[11px]">
                        {project.pipeline.map((step, sIdx) => (
                          <span key={step} className="inline-flex items-center gap-1.5">
                            <span style={{ color: 'var(--text-primary)' }}>{step}</span>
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
                          backgroundColor: 'var(--bg-elevated)',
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

          {/* 04 / Competency Matrix */}
          <CompetencyMatrix />

          {/* 05 / Experience & Teaching */}
          <section id="experience" className="scroll-mt-24">
            <div className="border-b hairline-divider pb-5">
              <div
                className="font-mono-tech text-[11px] uppercase tracking-widest"
                style={{ color: 'var(--accent-strong)' }}
              >
                05 / Engineering &amp; Pedagogy
              </div>
              <h2
                className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Experience &amp; Teaching
              </h2>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {EXPERIENCE.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="studio-panel studio-panel-hover rounded-lg p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-xs font-medium"
                      style={{ color: idx === 0 ? 'var(--accent-strong)' : 'var(--rose)' }}
                    >
                      {exp.organization}
                    </span>
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <h3
                    className="mt-2.5 text-base font-semibold sm:text-lg"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {exp.role}
                  </h3>
                  <p
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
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
      <footer className="border-t hairline-divider" style={{ backgroundColor: 'var(--bg-card)' }}>
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
              className="inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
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
              className="inline-flex items-center gap-1 rounded px-2.5 py-1.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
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
              className="inline-flex items-center gap-1 rounded px-2.5 py-1.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex items-center justify-center sm:justify-start gap-2 rounded px-3.5 py-2.5 text-xs font-medium shadow-lg"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--accent-border)',
            color: 'var(--text-primary)',
          }}
        >
          <Check className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--rose)' }} />
          <span className="font-mono-tech truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
