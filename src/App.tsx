import { useCallback, useState } from 'react';
import {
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
        {/* Hero */}
        <section className="academic-grid-bg border-b hairline-divider">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
              {/* Portrait on top on small portrait phones, right-aligned on landscape/sm+ */}
              <div className="order-1 sm:order-2 mx-auto shrink-0 sm:mx-0">
                <div className="portrait-frame">
                  <div className="portrait-inner p-1.5">
                    <img
                      src={PROFILE.photo}
                      alt={PROFILE.name}
                      className="h-36 w-36 rounded-xl object-cover object-top sm:h-48 sm:w-48 lg:h-52 lg:w-52"
                    />
                  </div>
                </div>
              </div>

              <div className="order-2 sm:order-1 flex-1 min-w-0 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px]"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-strong)',
                      border: '1px solid var(--accent-border)',
                    }}
                  >
                    <MapPin className="h-3 w-3" />
                    {PROFILE.location}
                  </span>
                  <span
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px]"
                    style={{
                      backgroundColor: 'var(--rose-soft)',
                      color: 'var(--rose)',
                      border: '1px solid var(--rose-border)',
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--rose)' }}
                    />
                    2024–2028 • Top 1%
                  </span>
                </div>

                <h1
                  className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {PROFILE.name}
                </h1>
                <p
                  className="mt-2.5 text-sm font-medium sm:text-lg"
                  style={{ color: 'var(--accent-strong)' }}
                >
                  {PROFILE.title}
                </p>
                <p
                  className="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:mx-0"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Autonomous AI Agents, On-Device Document Intelligence, Offline Voice RAG, and Multi-Agent Security.
                </p>

                {/* Minimal Action Row */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvFilename}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: '#FFFFFF',
                    }}
                  >
                    <Download className="h-4 w-4" />
                    <span>Download CV</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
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
                    className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Minimal 4-Metric Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4">
              {PROFILE.statStrip.map((stat) => (
                <div key={stat.label} className="studio-card rounded-xl px-4 py-3.5">
                  <div
                    className="font-mono-tech text-base font-semibold sm:text-xl"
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

        <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:space-y-16 sm:px-6 sm:py-14">
          {/* Education */}
          <section id="education" className="scroll-mt-24">
            <h2
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Education
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {EDUCATION.map((edu) => (
                <article key={edu.id} className="studio-card rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="font-mono-tech text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {edu.period}
                      </span>
                      <span
                        className="font-mono-tech rounded px-2 py-0.5 text-[11px] font-medium"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent-strong)',
                        }}
                      >
                        {edu.metric}
                      </span>
                    </div>

                    <h3
                      className="mt-3 text-base font-semibold leading-snug"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {edu.degree}
                    </h3>
                    <p
                      className="mt-1 text-xs"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {edu.institution}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Filterable Honors & Hackathon Timeline */}
          <HonorsTimeline />

          {/* Featured Research & AI Systems */}
          <section id="research" className="scroll-mt-24">
            <h2
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Research &amp; AI Systems
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {RESEARCH_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="studio-card rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <span
                      className="font-mono-tech inline-block rounded px-2 py-0.5 text-[11px]"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent-strong)',
                      }}
                    >
                      {project.domain}
                    </span>

                    <h3
                      className="mt-3.5 text-lg font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="mt-1.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded px-2 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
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

          {/* Interactive Competency Matrix */}
          <CompetencyMatrix />

          {/* Experience & Teaching */}
          <section id="experience" className="scroll-mt-24">
            <h2
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Experience &amp; Teaching
            </h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {EXPERIENCE.map((exp) => (
                <article key={exp.id} className="studio-card rounded-xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-xs font-medium"
                      style={{ color: 'var(--accent-strong)' }}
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
                    className="mt-2 text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {exp.role}
                  </h3>

                  <ul className="mt-3 space-y-1.5">
                    {exp.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: 'var(--rose)' }}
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
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 cursor-pointer"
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
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5"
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
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5"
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
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex items-center justify-center sm:justify-start gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium shadow-lg"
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
