import React from 'react';
import { EDUCATION_DATA, CERTIFICATIONS } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

export const EducationCertifications: React.FC = () => {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-[var(--border-hairline)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Education Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                Academic Credentials
              </p>
              <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
                Education
              </h2>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                    {EDUCATION_DATA.institution}, {EDUCATION_DATA.location}
                  </p>
                </div>
                <span className="text-xs font-medium text-[var(--accent-ink)] shrink-0">
                  {EDUCATION_DATA.expectedCompletion || EDUCATION_DATA.level}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-muted)] max-w-[65ch]">
                <strong className="font-medium text-[var(--text-primary)]">Research focus: </strong>
                {EDUCATION_DATA.researchFocus}
              </p>

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-3">
                  Relevant Coursework
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
                  {EDUCATION_DATA.coursework.map((course) => (
                    <li key={course} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 rounded-full bg-[var(--accent-primary)] shrink-0" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications & Training Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Additional Training
              </p>
              <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
                Certifications
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="py-5 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-base font-semibold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    {cert.period && (
                      <span className="text-xs text-[var(--text-muted)] shrink-0 tabular-nums">
                        {cert.period}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-[var(--accent-ink)]">{cert.issuer}</p>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)] pt-0.5">
                    {cert.details}
                  </p>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-[var(--accent-ink)] hover:underline"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <p className="pt-1 text-[11px] italic text-[var(--text-muted)]">
                      Certificate documentation available upon request.
                    </p>
                  )}
                </div>
              ))}
            </div>

            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Academic and professional references are available upon request.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
