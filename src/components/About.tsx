import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                Profile &amp; Background
              </p>
              <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
                Empirical economics grounded in clean, reproducible data work
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-[1.72] text-[var(--text-secondary)] max-w-[65ch]">
              <p>
                I am a final-year <strong className="font-semibold text-[var(--text-primary)]">Agricultural Economics</strong> undergraduate at the University of Ilorin working across quantitative research, applied data analysis, and machine learning dataset quality assurance.
              </p>
              <p>
                My academic and project work spans the full analytical workflow: structuring survey instruments, auditing raw records for missing values and outliers in <strong className="font-semibold text-[var(--text-primary)]">Python (Pandas, NumPy)</strong>, <strong className="font-semibold text-[var(--text-primary)]">SQL</strong>, and <strong className="font-semibold text-[var(--text-primary)]">Excel</strong>, estimating OLS and Cobb-Douglas econometric models, and presenting findings clearly with Matplotlib and Seaborn.
              </p>
              <p>
                Alongside academic research, I work remotely on multimodal AI data annotation and quality assurance across <strong className="font-semibold text-[var(--text-primary)]">uTest, GoTranscript, and Prism Labeller</strong>, consistently sustaining a 95%+ QA accuracy standard on structured evaluation tasks.
              </p>
            </div>

            <blockquote className="pl-5 border-l-2 border-[var(--accent-primary)] py-1 text-sm sm:text-[15px] italic text-[var(--text-secondary)] max-w-[60ch]">
              &ldquo;Analytical output is only useful when its assumptions, limitations, and cleaning steps are documented clearly enough for another reviewer to verify.&rdquo;
            </blockquote>
          </div>

          {/* Principles Ledger */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)] pb-3 border-b border-[var(--border-hairline)]">
              Guiding Working Principles
            </p>
            <ol className="divide-y divide-[var(--border-hairline)]">
              {PERSONAL_INFO.coreValues.map((value, idx) => (
                <li key={value.title} className="py-5 flex gap-4">
                  <span className="font-mono text-xs text-[var(--accent-ink)] tabular-nums pt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-serif text-base font-semibold text-[var(--text-primary)]">
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {value.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
