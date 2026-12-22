import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';
import { FileText, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Research', href: '#research', id: 'research' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const trackedIds = ['about', 'research', 'projects', 'experience', 'contact'];
      let current = '';
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 print:hidden ${
        isScrolled
          ? 'bg-[var(--surface-canvas)]/95 backdrop-blur-sm border-b border-[var(--border-hairline)]'
          : 'bg-[var(--surface-canvas)] border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Identity */}
          <a
            href="#hero"
            id="nav-logo-link"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group shrink-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-[var(--accent-primary)] text-[var(--surface-canvas)] dark:text-[#121210] font-serif font-semibold text-sm tracking-wide">
              {PERSONAL_INFO.monogram}
            </span>
            <div className="leading-tight">
              <span className="block font-serif text-base font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-ink)] transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="hidden sm:block text-[11px] text-[var(--text-muted)]">
                Agricultural Economics &amp; Data Analysis
              </span>
            </div>
          </a>

          {/* Primary Navigation (5 concise items) */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  id={`nav-link-${link.id}`}
                  className={`relative py-1 text-sm transition-colors ${
                    isActive
                      ? 'font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[var(--accent-primary)]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Utility Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />

            <button
              type="button"
              onClick={onOpenResume}
              id="nav-resume-btn"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--surface-canvas)] dark:text-[#121210] text-xs font-medium tracking-wide transition-colors hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Curriculum Vitae</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              id="nav-mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-5 pt-2 border-t border-[var(--border-hairline)]">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-sm font-medium text-[var(--text-secondary)] border-b border-[var(--border-hairline)]/60 hover:text-[var(--accent-ink)]"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 h-10 rounded-md bg-[var(--accent-primary)] text-[var(--surface-canvas)] dark:text-[#121210] text-xs font-medium cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>View / Print Curriculum Vitae</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
