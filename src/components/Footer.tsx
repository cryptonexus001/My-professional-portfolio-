import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)]/50 py-10 print:hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[var(--text-muted)]">
        <div className="space-y-1">
          <p className="font-serif text-sm font-semibold text-[var(--text-primary)]">
            {PERSONAL_INFO.name}
          </p>
          <p>
            {PERSONAL_INFO.tagline} · {PERSONAL_INFO.location}
          </p>
          <p className="text-[11px] pt-1">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href="#about" className="hover:text-[var(--text-primary)] transition-colors">
            About
          </a>
          <a href="#research" className="hover:text-[var(--text-primary)] transition-colors">
            Research
          </a>
          <a href="#projects" className="hover:text-[var(--text-primary)] transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-[var(--text-primary)] transition-colors">
            Experience
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="hover:text-[var(--accent-ink)] font-medium transition-colors cursor-pointer"
          >
            CV
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
