import { Copy, Download } from 'lucide-react';
import { PROFILE } from '../data/academicData';

interface NavbarProps {
  onCopyEmail: () => void;
}

const NAV_LINKS = [
  { href: '#education', label: 'Education' },
  { href: '#honors', label: 'Honors' },
  { href: '#research', label: 'Research' },
  { href: '#competencies', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
];

export function Navbar({ onCopyEmail }: NavbarProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b hairline-divider backdrop-blur-md"
      style={{ backgroundColor: 'rgba(5, 6, 8, 0.88)' }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 text-sm font-semibold tracking-tight font-display"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-md font-mono-tech text-[11px] font-medium"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-strong)',
              border: '1px solid var(--accent-border)',
            }}
          >
            RB
          </span>
          <span>{PROFILE.name}</span>
        </a>

        {/* Centered Nav Pill (Desktop / Landscape Tablet) */}
        <nav
          className="hidden md:flex items-center gap-1 rounded-full px-2 py-1"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
          }}
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1 text-xs font-medium transition-colors hover:text-white"
              style={{ color: 'var(--text-secondary)' }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Copy className="h-3.5 w-3.5" style={{ color: 'var(--rose)' }} />
            <span>Email</span>
          </button>

          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFilename}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#FFFFFF',
            }}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>
        </div>
      </div>

      {/* Mobile / Portrait Quick-Nav Strip */}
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
