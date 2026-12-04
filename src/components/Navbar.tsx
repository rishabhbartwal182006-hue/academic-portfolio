import { Copy, Download } from 'lucide-react';
import { PROFILE } from '../data/academicData';

interface NavbarProps {
  onCopyEmail: () => void;
}

const NAV_LINKS = [
  { href: '#education', num: '01', label: 'Education' },
  { href: '#honors', num: '02', label: 'Honors' },
  { href: '#research', num: '03', label: 'Systems' },
  { href: '#competencies', num: '04', label: 'Stack' },
  { href: '#experience', num: '05', label: 'Experience' },
];

export function Navbar({ onCopyEmail }: NavbarProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b hairline-divider backdrop-blur-xl"
      style={{ backgroundColor: 'rgba(4, 5, 7, 0.86)' }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 text-sm font-semibold tracking-tight font-display"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded font-mono-tech text-[10px] font-medium"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-strong)',
              border: '1px solid var(--accent-border)',
            }}
          >
            RB
          </span>
          <span>{PROFILE.name}</span>
          <span
            className="hidden lg:inline font-mono-tech text-[11px] font-normal"
            style={{ color: 'var(--text-muted)' }}
          >
            / CSE ’28
          </span>
        </a>

        {/* Editorial Navigation */}
        <nav className="hidden md:flex items-center gap-5" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-baseline gap-1.5 text-xs font-medium transition-colors hover:text-white"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span
                className="font-mono-tech text-[10px] transition-colors group-hover:text-[#38BDF8]"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.num}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-white/20 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Copy className="h-3 w-3" style={{ color: 'var(--rose)' }} />
            <span>Email</span>
          </button>

          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFilename}
            className="inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#FFFFFF',
            }}
          >
            <Download className="h-3 w-3" />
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
            <span className="font-mono-tech mr-1 text-[10px]" style={{ color: 'var(--text-muted)' }}>
              {item.num}
            </span>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
