import React from 'react';
import { EXPERIENCES } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-[var(--surface-subtle)]/40 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Career &amp; Research History
          </p>
          <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
            Experience &amp; Training
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start"
            >
              {/* Date & Meta Column */}
              <div className="lg:col-span-3 space-y-1 text-xs">
                <p className="font-medium text-[var(--text-primary)] tabular-nums">{exp.period}</p>
                <p className="text-[var(--text-muted)]">{exp.location}</p>
                <p className="text-[var(--accent-ink)] pt-0.5">{exp.type}</p>
              </div>

              {/* Role Details Column */}
              <div className="lg:col-span-9 space-y-3">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)] leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                    {exp.organization}
                    {exp.platforms && (
                      <span className="text-[var(--text-muted)]"> — {exp.platforms}</span>
                    )}
                  </p>
                </div>

                <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] list-disc list-outside pl-4 max-w-[68ch]">
                  {exp.description.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <p className="pt-2 text-xs text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text-secondary)]">Tools:</span>{' '}
                  {exp.technologies.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
