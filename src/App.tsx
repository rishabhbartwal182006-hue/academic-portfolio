import { useCallback, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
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
    <div id="top" className="min-h-dvh flex flex-col bg-white text-[#111111]">
      <Navbar onCopyEmail={handleCopyEmail} />

      <main className="flex-1 pt-[92px] md:pt-[60px]">
        {/* Bazil-Inspired Monochrome Editorial Hero */}
        <section className="relative border-b hairline-divider bg-white overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
            {/* Greeting Line */}
            <p className="text-center text-sm sm:text-base font-medium text-zinc-600">
              👋, my name is{' '}
              <span className="font-semibold text-[#111111]">Rishabh</span> and I am an
            </p>

            {/* Layered Giant Typography + Centered B&W Portrait */}
            <div className="relative mt-4 sm:mt-6 flex flex-col items-center justify-center">
              {/* Background Solid + Outlined Typography */}
              <div
                aria-hidden="true"
                className="relative z-0 flex flex-col items-center text-center select-none pointer-events-none leading-[0.9]"
              >
                <span className="font-condensed text-[3.4rem] sm:text-[6.2rem] md:text-[8rem] lg:text-[9.2rem] font-bold uppercase tracking-tight text-[#111111]">
                  AI Systems
                </span>
                <span className="font-condensed text-[3.4rem] sm:text-[6.2rem] md:text-[8rem] lg:text-[9.2rem] font-bold uppercase tracking-tight text-outline-dark">
                  &amp; Researcher
                </span>
              </div>

              {/* Centered B&W Portrait Overlapping Typography */}
              <div className="relative z-10 -mt-12 sm:-mt-28 md:-mt-36 lg:-mt-44 w-56 sm:w-72 md:w-80 lg:w-[340px]">
                <div className="relative overflow-hidden rounded-t-2xl">
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    className="w-full h-64 sm:h-80 md:h-[360px] object-cover object-top grayscale contrast-110"
                  />
                  {/* Smooth studio fade into pure white canvas at bottom */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                    style={{
                      background:
                        'linear-gradient(to top, #FFFFFF 8%, rgba(255,255,255,0.75) 45%, transparent 100%)',
                    }}
                  />
                </div>
              </div>

              {/* White-Stroked Editorial Overlay Text (visible on sm+ over portrait) */}
              <div
                aria-hidden="true"
                className="hidden sm:flex pointer-events-none select-none absolute inset-x-0 top-0 z-20 flex-col items-center text-center leading-[0.9] mix-blend-normal"
              >
                <span className="font-condensed text-[6.2rem] md:text-[8rem] lg:text-[9.2rem] font-bold uppercase tracking-tight text-outline-white opacity-55">
                  AI Systems
                </span>
              </div>
            </div>

            {/* Bottom Hero Bar: Location (left), Dual CTAs (center), Credentials (right) */}
            <div className="relative z-20 mt-4 sm:-mt-6 grid items-center gap-6 md:grid-cols-3">
              <div className="text-center md:text-left">
                <p className="text-sm font-medium text-zinc-700">
                  based in <span className="font-semibold text-[#111111]">Dehradun, India.</span>
                </p>
                <p className="mt-0.5 font-mono-tech text-[11px] text-zinc-500">
                  B.Tech CSE (2024–2028) • CGPA 9.75 / 10.0
                </p>
              </div>

              {/* Bazil-style Dual Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFilename}
                  className="inline-flex items-center gap-2 rounded px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-85"
                  style={{ backgroundColor: '#111111', color: '#FFFFFF' }}
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download CV (PDF)</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded border px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-zinc-100 cursor-pointer"
                  style={{
                    borderColor: '#111111',
                    color: '#111111',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <Copy className="h-3.5 w-3.5" style={{ color: 'var(--rose)' }} />
                  <span>Copy Email</span>
                </button>
              </div>

              {/* Subtle Monochrome Credential Marks */}
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-1 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
                <span>MLH Winner</span>
                <span>GEHU 1st</span>
                <span>HIAL Finalist</span>
              </div>
            </div>

            {/* Secondary Links + Unified 4-Cell Academic Ledger */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-zinc-500">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#111111] transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <span className="text-zinc-300">/</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#111111] transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <span className="text-zinc-300">/</span>
              <span className="font-mono-tech text-[11px] text-zinc-500">{PROFILE.email}</span>
            </div>

            <div className="studio-panel mt-8 rounded-lg grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/[0.08]">
              {PROFILE.statStrip.map((stat, idx) => (
                <div key={stat.label} className="px-4 py-4 sm:px-5">
                  <span
                    className="font-mono-tech text-[10px] uppercase tracking-wider"
                    style={{ color: idx === 1 ? 'var(--rose)' : 'var(--text-muted)' }}
                  >
                    {stat.monoBadge}
                  </span>
                  <div
                    className="mt-1 font-mono-tech text-xl font-semibold sm:text-2xl tabular-nums"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content Sections */}
        <div className="mx-auto max-w-6xl space-y-20 px-4 py-14 sm:px-8 sm:py-16">
          {/* 01 / Education */}
          <section id="education" className="scroll-mt-24">
            <div className="border-b hairline-divider pb-5">
              <div
                className="font-mono-tech text-[11px] uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}
              >
                01 / Academic Standing
              </div>
              <h2
                className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Education
              </h2>
            </div>

            <div className="studio-panel mt-6 rounded-lg divide-y divide-black/[0.08]">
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
                        backgroundColor: idx === 0 ? '#111111' : 'var(--bg-subtle)',
                        borderColor: idx === 0 ? '#111111' : 'var(--border-subtle)',
                        color: idx === 0 ? '#FFFFFF' : 'var(--text-primary)',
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
                style={{ color: 'var(--text-muted)' }}
              >
                03 / Engineered Systems
              </div>
              <h2
                className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl"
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
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {project.domain}
                      </span>
                    </div>

                    <h3
                      className="mt-4 font-display text-xl font-bold tracking-tight"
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
                        backgroundColor: 'var(--bg-subtle)',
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
                            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                              {step}
                            </span>
                            {sIdx < project.pipeline.length - 1 && (
                              <ArrowRight
                                className="h-3 w-3 shrink-0"
                                style={{ color: sIdx === 1 ? 'var(--rose)' : '#111111' }}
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

          {/* 04 / Competency Matrix */}
          <CompetencyMatrix />

          {/* 05 / Experience & Teaching */}
          <section id="experience" className="scroll-mt-24">
            <div className="border-b hairline-divider pb-5">
              <div
                className="font-mono-tech text-[11px] uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}
              >
                05 / Engineering &amp; Pedagogy
              </div>
              <h2
                className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl"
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
                      className="font-mono-tech text-xs font-semibold"
                      style={{ color: idx === 0 ? '#111111' : 'var(--rose)' }}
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
                          style={{ color: idx === 0 ? '#111111' : 'var(--rose)' }}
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
      <footer className="border-t hairline-divider bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="text-xs break-all sm:break-normal" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold text-[#111111]">
              {PROFILE.name}
            </span>{' '}
            • <span className="font-mono-tech">{PROFILE.email}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 bg-white hover:bg-zinc-100 cursor-pointer"
              style={{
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
              className="inline-flex items-center gap-1 rounded border px-2.5 py-1.5 bg-white hover:bg-zinc-100"
              style={{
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
              className="inline-flex items-center gap-1 rounded border px-2.5 py-1.5 bg-white hover:bg-zinc-100"
              style={{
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

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex items-center justify-center sm:justify-start gap-2 rounded px-3.5 py-2.5 text-xs font-medium shadow-lg"
          style={{
            backgroundColor: '#111111',
            color: '#FFFFFF',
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
