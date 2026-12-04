import { useMemo, useState } from 'react';
import { Award, Medal, Trophy } from 'lucide-react';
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

  const getIcon = (category: Exclude<AwardCategory, 'all'>) => {
    if (category === 'winners') return <Trophy className="h-4 w-4" />;
    if (category === 'podium') return <Medal className="h-4 w-4" />;
    return <Award className="h-4 w-4" />;
  };

  return (
    <section id="honors" className="scroll-mt-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2
          className="text-xl font-bold tracking-tight sm:text-2xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Hackathon Honors
        </h2>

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
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all cursor-pointer"
                style={{
                  backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-card)',
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-subtle)'}`,
                }}
              >
                <span>{filter.label}</span>
                <span
                  className="font-mono-tech text-[10px] opacity-80"
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {filteredHonors.map((honor) => (
          <article
            key={honor.id}
            className="studio-card rounded-xl p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3.5">
              <div
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{
                  backgroundColor:
                    honor.category === 'winners'
                      ? 'var(--accent-soft)'
                      : 'var(--bg-elevated)',
                  color:
                    honor.category === 'winners'
                      ? 'var(--accent-strong)'
                      : 'var(--text-secondary)',
                  border: `1px solid ${
                    honor.category === 'winners'
                      ? 'var(--accent-border)'
                      : 'var(--border-subtle)'
                  }`,
                }}
              >
                {getIcon(honor.category)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    className="text-sm sm:text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {honor.award}
                  </h3>
                </div>
                <p
                  className="mt-0.5 text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {honor.event}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pl-12 sm:pl-0 sm:justify-end shrink-0">
              <span
                className="font-mono-tech rounded px-2 py-1 text-[11px]"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {honor.institution}
              </span>
              <span
                className="font-mono-tech rounded px-2 py-1 text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-strong)',
                  border: '1px solid var(--accent-border)',
                }}
              >
                {honor.year}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
