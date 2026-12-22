import React, { useState } from 'react';
import { PERSONAL_INFO, SITE_CONFIG, EDUCATION_DATA } from '../data/portfolioData';
import { ArrowRight, FileText, Github, Linkedin, Mail, Check, Copy } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <section
      id="hero"
      className="pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Primary Editorial Introduction */}
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              {PERSONAL_INFO.tagline}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.02em] leading-[1.12] text-[var(--text-primary)]">
              {PERSONAL_INFO.headline}
            </h1>

            <p className="text-base sm:text-lg leading-[1.68] text-[var(--text-secondary)] max-w-[62ch]">
              {PERSONAL_INFO.heroLead}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#research"
                id="hero-cta-research"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-[var(--surface-canvas)] dark:text-[#121210] text-sm font-medium transition-colors"
              >
                <span>Read Featured Research</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                id="hero-cta-resume"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-subtle)] text-[var(--text-primary)] text-sm font-medium transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[var(--accent-ink)]" />
                <span>Curriculum Vitae</span>
              </button>
            </div>

            {/* Quiet External Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-[var(--text-muted)]">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-social-github"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                <span>github.com/{PERSONAL_INFO.githubUsername}</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-social-linkedin"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>linkedin.com/in/{PERSONAL_INFO.linkedinUsername}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                id="hero-social-email-copy"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                    <span className="text-[var(--accent-ink)] font-medium">Email copied</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5" />
                    <span>{PERSONAL_INFO.email}</span>
                    <Copy className="h-3 w-3 opacity-60" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Formal Researcher Profile Card (Replaces fake terminal) */}
          <aside className="lg:col-span-4">
            <div className="border border-[var(--border-hairline)] bg-[var(--surface-elevated)] rounded-md overflow-hidden">
              {/* Portrait Slot */}
              <div className="flex items-center gap-4 p-5 border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]/60">
                {SITE_CONFIG.avatarUrl ? (
                  <img
                    src={SITE_CONFIG.avatarUrl}
                    alt={`${PERSONAL_INFO.name} portrait`}
                    className="h-16 w-16 rounded-sm object-cover border border-[var(--border-hairline)]"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="h-16 w-16 shrink-0 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] flex items-center justify-center font-serif text-xl font-semibold text-[var(--accent-ink)]"
                  >
                    {PERSONAL_INFO.monogram}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-serif text-lg font-semibold text-[var(--text-primary)] leading-tight">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {EDUCATION_DATA.level} · B.Agric. Candidate
                  </p>
                </div>
              </div>

              {/* Structured Dossier Metadata */}
              <dl className="divide-y divide-[var(--border-hairline)] text-xs">
                <div className="px-5 py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)] shrink-0">Institution</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    University of Ilorin
                  </dd>
                </div>
                <div className="px-5 py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)] shrink-0">Department</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    Agricultural Economics
                  </dd>
                </div>
                <div className="px-5 py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)] shrink-0">Location</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {PERSONAL_INFO.location}
                  </dd>
                </div>
                <div className="px-5 py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-muted)] shrink-0">Status</dt>
                  <dd className="text-right font-medium text-[var(--accent-ink)]">
                    Open to Roles &amp; Research
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Clean Single-Row Proof Strip */}
        <div className="mt-14 pt-8 border-t border-[var(--border-hairline)] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PERSONAL_INFO.keyFacts.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="font-serif text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-[var(--text-primary)] tabular-nums">
                {fact.value}
              </p>
              <p className="text-xs font-medium text-[var(--text-primary)]">{fact.label}</p>
              <p className="text-xs text-[var(--text-muted)] leading-snug">{fact.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
