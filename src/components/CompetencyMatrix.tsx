import { useState } from 'react';
import { COMPETENCIES, RESEARCH_PROJECTS } from '../data/academicData';

export function CompetencyMatrix() {
  const [activeTabId, setActiveTabId] = useState(COMPETENCIES[0].id);

  const activeDomain =
    COMPETENCIES.find((c) => c.id === activeTabId) ?? COMPETENCIES[0];

  const linkedProjects = RESEARCH_PROJECTS.filter((project) =>
    activeDomain.linkedProjectIds.includes(project.id)
  );

  return (
    <section id="competencies" className="scroll-mt-24">
      <div className="border-b hairline-divider pb-5">
        <div
          className="font-mono-tech text-[11px] uppercase tracking-widest"
          style={{ color: 'var(--text-muted)' }}
        >
          04 / Technical Specification
        </div>
        <h2
          className="mt-1.5 font-theme-heading text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Competency Matrix
        </h2>
      </div>

      <div
        className="mt-5 flex flex-wrap gap-1.5"
        role="tablist"
        aria-label="Technical competency domains"
      >
        {COMPETENCIES.map((domain, idx) => {
          const isActive = domain.id === activeDomain.id;
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(domain.id)}
              className="inline-flex items-center gap-2 rounded px-3 py-2 text-xs font-medium transition-all cursor-pointer"
              style={{
                backgroundColor: isActive ? 'var(--btn-primary-bg)' : 'var(--bg-card)',
                color: isActive ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                border: `1px solid ${isActive ? 'var(--btn-primary-bg)' : 'var(--border-subtle)'}`,
              }}
            >
              <span
                className="font-mono-tech text-[10px]"
                style={{ color: isActive ? 'var(--rose)' : 'var(--text-muted)' }}
              >
                0{idx + 1}
              </span>
              <span>{domain.label}</span>
            </button>
          );
        })}
      </div>

      <div className="studio-panel mt-4 rounded-lg overflow-hidden">
        <div
          className="border-b px-5 py-3.5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-subtle)',
          }}
        >
          <span className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {activeDomain.label}
          </span>
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {activeDomain.shortDesc}
          </span>
        </div>

        <div className="grid lg:grid-cols-3">
          <div className="lg:col-span-2">
            {activeDomain.skills.map((skill, idx) => (
              <div
                key={skill.name}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                style={{
                  borderTop: idx > 0 ? '1px solid var(--border-subtle)' : 'none',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono-tech text-[10px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {skill.name}
                  </span>
                </div>
                <span
                  className="pl-6 sm:pl-0 font-mono-tech text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {skill.focus}
                </span>
              </div>
            ))}
          </div>

          <div
            className="p-5 border-t lg:border-t-0 lg:border-l"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div
              className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: 'var(--rose)' }}
            >
              Applied Systems
            </div>
            <div className="mt-3 space-y-2">
              {linkedProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded border px-3 py-2.5"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </div>
                  <div
                    className="mt-0.5 font-mono-tech text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {project.domain}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
