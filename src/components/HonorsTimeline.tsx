import { useMemo, useState } from 'react';
import { HONORS, type AwardCategory } from '../data/academicData';

const FILTERS: { id: AwardCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'winners', label: '1st Place / Winners' },
  { id: 'podium', label: 'Podium Finishes' },
  { id: 'finalist', label: 'Finalist' },
];

export function HonorsTimeline() {
  const [activeFilter, setActiveFilter] = useState<AwardCategory>('all');

  const filteredHonors = useMemo(() => {
    if (activeFilter === 'all') return HONORS;
    return HONORS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="honors" className="scroll-mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b hairline-divider pb-5">
        <div>
          <div className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent-strong)' }}>
            02 / Competitive Record
          </div>
          <h2
            className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Hackathon Honors
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter honors by award type">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            const count =
              filter.id === 'all'
                ? HONORS.length
                : HONORS.filter((h) => h.category === filter.id).length;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className="inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer"
                style={{
                  backgroundColor: isActive ? 'var(--bg-elevated)' : 'transparent',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  border: `1px solid ${isActive ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
                }}
              >
                <span>{filter.label}</span>
                <span
                  className="font-mono-tech text-[10px]"
                  style={{ color: isActive ? 'var(--accent-strong)' : 'var(--text-muted)' }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chronological Ledger with vertical rail */}
      <div className="studio-panel mt-6 rounded-lg divide-y divide-white/[0.06]">
        {filteredHonors.map((honor) => {
          const isWinner = honor.category === 'winners';
          return (
            <article
              key={honor.id}
              className="group flex flex-col gap-2.5 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 transition-colors hover:bg-white/[0.02]"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: isWinner ? 'var(--rose)' : 'var(--accent-strong)',
                    boxShadow: isWinner
                      ? '0 0 10px rgba(255, 59, 139, 0.5)'
                      : '0 0 8px rgba(56, 189, 248, 0.35)',
                  }}
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className="text-sm font-semibold sm:text-[15px]"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {honor.award}
                    </h3>
                    <span
                      className="font-mono-tech text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor: isWinner ? 'var(--rose-soft)' : 'var(--accent-soft)',
                        color: isWinner ? 'var(--rose)' : 'var(--accent-strong)',
                      }}
                    >
                      {honor.domainTag}
                    </span>
                  </div>
                  <p
                    className="mt-0.5 text-xs sm:text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {honor.event}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-5.5 sm:pl-0 shrink-0 font-mono-tech text-[11px]">
                <span style={{ color: 'var(--text-muted)' }}>{honor.institution}</span>
                <span
                  className="rounded px-2 py-0.5 border"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {honor.year}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
