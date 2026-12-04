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
          style={{ color: 'var(--accent-strong)' }}
        >
          04 / Technical Specification
        </div>
        <h2
          className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Competency Matrix
        </h2>
      </div>

      {/* Segmented Domain Selector */}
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
                backgroundColor: isActive ? 'var(--bg-elevated)' : 'var(--bg-card)',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: `1px solid ${isActive ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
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

      {/* Divided 2-Pane Specification Sheet */}
      <div className="studio-panel mt-4 rounded-lg overflow-hidden">
        <div
          className="border-b px-5 py-3.5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <span className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
            {activeDomain.label}
          </span>
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {activeDomain.shortDesc}
          </span>
        </div>

        <div className="grid lg:grid-cols-3 lg:divide-x divide-y lg:divide-y-0 divide-white/[0.06]">
          {/* Capabilities Grid */}
          <div className="lg:col-span-2 divide-y divide-white/[0.06]">
            {activeDomain.skills.map((skill, idx) => (
              <div
                key={skill.name}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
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
                  style={{ color: 'var(--accent-strong)' }}
                >
                  {skill.focus}
                </span>
              </div>
            ))}
          </div>

          {/* Applied Systems Column */}
          <div className="p-5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.01)' }}>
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
                    backgroundColor: 'var(--bg-elevated)',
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
