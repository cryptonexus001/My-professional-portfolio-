import React, { useState } from 'react';
import { RESEARCH_PROJECTS, THESIS_CODE_SNIPPET } from '../data/portfolioData';
import { ArrowUpRight, Copy, Check, Mail, ExternalLink } from 'lucide-react';

export const ResearchShowcase: React.FC = () => {
  const thesis = RESEARCH_PROJECTS.find((p) => p.id === 'final-year-thesis') || RESEARCH_PROJECTS[0];
  const [activeTab, setActiveTab] = useState<'methodology' | 'findings' | 'specification'>('methodology');
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(THESIS_CODE_SNIPPET).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  return (
    <section id="research" className="py-20 sm:py-24 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Featured Academic Research
          </p>
          <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
            {thesis.title}
          </h2>
          <p className="text-sm text-[var(--text-muted)]">
            {thesis.role} · {thesis.institution} · {thesis.timeline}
          </p>
        </div>

        {/* Research Dossier Sheet */}
        <article className="border border-[var(--border-hairline)] bg-[var(--surface-elevated)] rounded-md overflow-hidden">
          {/* Top Summary & Key Figures */}
          <div className="p-6 sm:p-9 border-b border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div>
                <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2">
                  Abstract
                </h3>
                <p className="text-[15px] leading-[1.72] text-[var(--text-secondary)] max-w-[65ch]">
                  {thesis.abstract}
                </p>
              </div>
              <div className="pt-2">
                <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1.5">
                  Research Problem
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)] max-w-[65ch]">
                  {thesis.problem}
                </p>
              </div>
            </div>

            {/* Clean Metadata Column */}
            <dl className="lg:col-span-4 divide-y divide-[var(--border-hairline)] border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)] lg:pl-8 text-xs">
              {thesis.metrics.map((m) => (
                <div key={m.label} className="py-3 first:pt-3 lg:first:pt-0 flex items-baseline justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">{m.label}</dt>
                  <dd className="font-mono font-medium text-[var(--text-primary)] tabular-nums text-right">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Tabbed Details */}
          <div className="px-6 sm:px-9 pt-4">
            <div
              role="tablist"
              aria-label="Thesis research details"
              className="flex flex-wrap gap-x-7 gap-y-2 border-b border-[var(--border-hairline)]"
            >
              {[
                { id: 'methodology', label: 'Methodology' },
                { id: 'findings', label: 'Findings & Limitations' },
                { id: 'specification', label: 'Model & Python Code' },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`relative pb-3 text-sm transition-colors cursor-pointer ${
                      isActive
                        ? 'font-medium text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--accent-primary)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panels */}
          <div className="p-6 sm:p-9">
            {activeTab === 'methodology' && (
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                {thesis.methodology.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="font-mono text-xs text-[var(--accent-ink)] tabular-nums pt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{step}</p>
                  </li>
                ))}
              </ol>
            )}

            {activeTab === 'findings' && (
              <div className="space-y-6">
                <ul className="divide-y divide-[var(--border-hairline)]">
                  {thesis.keyFindings.map((finding, idx) => (
                    <li key={idx} className="py-4 first:pt-0 flex items-start gap-4">
                      <span className="font-mono text-xs text-[var(--accent-ink)] tabular-nums pt-0.5 shrink-0">
                        Finding {idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-[68ch]">
                        {finding}
                      </p>
                    </li>
                  ))}
                </ul>

                {thesis.caveat && (
                  <div className="p-4 rounded-sm bg-[var(--surface-subtle)] border-l-2 border-[var(--border-strong)] text-xs leading-relaxed text-[var(--text-muted)]">
                    <strong className="font-semibold text-[var(--text-primary)]">Methodological note: </strong>
                    {thesis.caveat}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'specification' && (
              <div className="space-y-6">
                <div className="p-5 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Log-Linearized Cobb-Douglas Specification
                  </p>
                  <p className="font-mono text-xs sm:text-sm text-[var(--text-primary)] overflow-x-auto py-1">
                    ln(Y) = β₀ + β₁·ln(Fertilizer) + β₂·ln(Labor) + β₃·ln(Capital) + β₄·Rainfall + ε
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)] max-w-[70ch]">
                    Estimated via Ordinary Least Squares with heteroskedasticity-robust (HC3) standard errors. Coefficients β₁–β₃ represent input output elasticities; β₄ measures the semi-elasticity of yield with respect to rainfall (mm).
                  </p>
                </div>

                <div className="rounded-sm border border-[var(--border-hairline)] overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--surface-subtle)] border-b border-[var(--border-hairline)] text-xs">
                    <span className="font-mono text-[var(--text-muted)]">
                      estimation_pipeline.py <span className="opacity-70">(Reference statsmodels snippet)</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                          <span className="text-[var(--accent-ink)]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 overflow-x-auto text-xs leading-relaxed font-mono bg-[#181815] text-[#ebe7df]">
                    <code>{THESIS_CODE_SNIPPET}</code>
                  </pre>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text-primary)]">Stack:</span>
                  {thesis.tools.join(' · ')}
                </div>
              </div>
            )}
          </div>

          {/* Honest Artifact Bar */}
          <div className="px-6 sm:px-9 py-4 bg-[var(--surface-subtle)]/70 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <p className="text-[var(--text-muted)]">{thesis.artifactNote}</p>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              {thesis.reportUrl && (
                <a
                  href={thesis.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-ink)] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Read Report PDF</span>
                </a>
              )}
              {thesis.repoUrl && (
                <a
                  href={thesis.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-ink)] hover:underline"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                </a>
              )}
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-ink)] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Request Research Brief</span>
              </a>
              <a
                href="#lab"
                className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
              >
                <span>Open Model Simulator</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
