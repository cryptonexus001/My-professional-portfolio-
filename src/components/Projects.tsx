import React, { useState } from 'react';
import { RESEARCH_PROJECTS } from '../data/portfolioData';
import { ArrowUpRight, Mail } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'agritech' | 'ai'>('all');

  // Exclude featured thesis so it isn't duplicated right beneath ResearchShowcase
  const appliedProjects = RESEARCH_PROJECTS.filter((p) => p.id !== 'final-year-thesis');

  const filteredProjects = appliedProjects.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.category === activeFilter;
  });

  const filters: { id: 'all' | 'agritech' | 'ai'; label: string }[] = [
    { id: 'all', label: `All Initiatives (${appliedProjects.length})` },
    { id: 'agritech', label: 'AgriTech & Econometrics' },
    { id: 'ai', label: 'AI Data & QA' },
  ];

  return (
    <section id="projects" className="py-20 sm:py-24 bg-[var(--surface-subtle)]/40 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              Selected Applied Work
            </p>
            <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
              Projects &amp; Data Pipelines
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--border-hairline)] pb-1">
            {filters.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`relative pb-1.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {f.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[5px] h-[2px] bg-[var(--accent-primary)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Structured Case Study Rows */}
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Meta Column */}
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs text-[var(--accent-ink)] font-medium">{project.subtitle}</p>
                <h3 className="font-serif text-xl sm:text-[1.35rem] font-semibold text-[var(--text-primary)] leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {project.role} · {project.timeline}
                </p>
                <p className="text-xs text-[var(--text-muted)]">{project.institution}</p>

                {/* Metrics Row */}
                <dl className="pt-4 grid grid-cols-3 gap-3 border-t border-[var(--border-hairline)]/80 mt-4">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dd className="font-mono text-xs sm:text-sm font-medium text-[var(--text-primary)] tabular-nums">
                        {m.value}
                      </dd>
                      <dt className="text-[11px] text-[var(--text-muted)] leading-snug mt-0.5">
                        {m.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Right Narrative Column */}
              <div className="lg:col-span-8 space-y-4">
                <p className="text-sm sm:text-[15px] leading-[1.68] text-[var(--text-secondary)] max-w-[68ch]">
                  {project.abstract}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1 text-xs sm:text-[13px] leading-relaxed">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-[var(--text-primary)] uppercase tracking-[0.08em] text-[11px]">
                      Problem Addressed
                    </h4>
                    <p className="text-[var(--text-muted)]">{project.problem}</p>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-[var(--text-primary)] uppercase tracking-[0.08em] text-[11px]">
                      Key Outcome
                    </h4>
                    <p className="text-[var(--text-muted)]">{project.keyFindings[0]}</p>
                  </div>
                </div>

                {project.caveat && (
                  <p className="text-xs italic text-[var(--text-muted)]">
                    Note: {project.caveat}
                  </p>
                )}

                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--border-hairline)]/70">
                  <p className="text-xs text-[var(--text-muted)]">
                    {project.tools.join(' · ')}
                  </p>

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-ink)] hover:underline shrink-0"
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-ink)] hover:underline shrink-0"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Artifacts on request</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
