import { Download } from 'lucide-react';
import { PROFILE } from '../data/academicData';

interface NavbarProps {
  onCopyEmail: () => void;
}

const NAV_LINKS = [
  { href: '#education', label: 'Education' },
  { href: '#honors', label: 'Honors' },
  { href: '#research', label: 'Systems' },
  { href: '#competencies', label: 'Stack' },
  { href: '#experience', label: 'Experience' },
];

export function Navbar({ onCopyEmail }: NavbarProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b hairline-divider backdrop-blur-md"
      style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
        {/* Bazil-style Bold Condensed Brand Mark */}
        <a
          href="#top"
          className="flex items-baseline shrink-0 font-condensed text-2xl font-bold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          <span>Rishabh</span>
          <span style={{ color: 'var(--rose)' }}>.</span>
        </a>

        {/* Right Cluster: Clean Nav + Pill CTA */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium transition-opacity hover:opacity-60"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onCopyEmail}
              className="hidden sm:inline-flex items-center rounded border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-zinc-100 cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
                backgroundColor: '#FFFFFF',
              }}
            >
              Email
            </button>

            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvFilename}
              className="inline-flex items-center gap-1.5 rounded px-3.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-85"
              style={{
                backgroundColor: '#111111',
                color: '#FFFFFF',
              }}
            >
              <Download className="h-3 w-3" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>

      {/* Smartphone Quick-Nav Strip */}
      <nav
        className="no-scrollbar flex items-center justify-between gap-4 overflow-x-auto border-t hairline-divider px-4 py-2 md:hidden"
        aria-label="Mobile navigation"
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 text-xs font-medium whitespace-nowrap"
            style={{ color: 'var(--text-secondary)' }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
