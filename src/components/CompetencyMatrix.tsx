import { useState } from 'react';
import { Check } from 'lucide-react';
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
      <div>
        <h2
          className="text-xl font-bold tracking-tight sm:text-2xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Competency Matrix
        </h2>
      </div>

      {/* Tabs */}
      <div
        className="mt-5 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Technical competency domains"
      >
        {COMPETENCIES.map((domain) => {
          const isActive = domain.id === activeDomain.id;
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(domain.id)}
              className="rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer"
              style={{
                backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-card)',
                color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-subtle)'}`,
              }}
            >
              {domain.label}
            </button>
          );
        })}
      </div>

      {/* Active Domain Panel */}
      <div className="studio-card mt-4 rounded-xl p-5 sm:p-6">
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {activeDomain.shortDesc}
        </p>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* Skills Column */}
          <div className="lg:col-span-2 grid gap-3 sm:grid-cols-2">
            {activeDomain.skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-lg p-3.5"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex items-center gap-2">
                  <Check
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: 'var(--accent-strong)' }}
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {skill.name}
                  </span>
                </div>
                <p
                  className="mt-1 pl-5.5 font-mono-tech text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {skill.focus}
                </p>
              </div>
            ))}
          </div>

          {/* Linked Projects Column */}
          <div
            className="rounded-lg p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--accent-strong)' }}
            >
              Applied Systems
            </div>
            <div className="mt-3 space-y-2">
              {linkedProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-md px-3 py-2"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    className="truncate text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </div>
                  <div
                    className="truncate font-mono-tech text-[11px]"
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
