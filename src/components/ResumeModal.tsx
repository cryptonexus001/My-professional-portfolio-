import React, { useEffect, useState } from 'react';
import {
  PERSONAL_INFO,
  SKILL_CATEGORIES,
  EXPERIENCES,
  EDUCATION_DATA,
  CERTIFICATIONS,
  RESEARCH_PROJECTS,
  SITE_CONFIG,
} from '../data/portfolioData';
import { X, Printer, Copy, Check, Download } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('cv-modal-open');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('cv-modal-open');
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const thesis = RESEARCH_PROJECTS.find((p) => p.id === 'final-year-thesis');

  const handleCopyMarkdown = () => {
    const skillLines = SKILL_CATEGORIES.map(
      (cat) => `- ${cat.title}: ${cat.skills.map((s) => s.name).join(', ')}`
    ).join('\n');

    const expLines = EXPERIENCES.map(
      (exp) =>
        `### ${exp.role} — ${exp.organization}${exp.platforms ? ` (${exp.platforms})` : ''}\n${exp.period} | ${exp.location}\n${exp.description.map((b) => `- ${b}`).join('\n')}`
    ).join('\n\n');

    const certLines = CERTIFICATIONS.map(
      (c) => `- ${c.title} — ${c.issuer}${c.period ? ` (${c.period})` : ''}`
    ).join('\n');

    const text = [
      `# ${PERSONAL_INFO.name.toUpperCase()}`,
      PERSONAL_INFO.tagline,
      `${PERSONAL_INFO.location} | ${PERSONAL_INFO.email} | ${PERSONAL_INFO.linkedin} | ${PERSONAL_INFO.github}`,
      '',
      '## PROFESSIONAL SUMMARY',
      PERSONAL_INFO.summary,
      '',
      '## TECHNICAL SKILLS',
      skillLines,
      '',
      '## EXPERIENCE & RESEARCH',
      expLines,
      '',
      '## EDUCATION',
      `${EDUCATION_DATA.degree} — ${EDUCATION_DATA.institution}, ${EDUCATION_DATA.location} (${EDUCATION_DATA.expectedCompletion || EDUCATION_DATA.level})`,
      `Coursework: ${EDUCATION_DATA.coursework.join(', ')}`,
      '',
      '## CERTIFICATIONS & TRAINING',
      certLines,
    ].join('\n');

    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div
      className="cv-print-root fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${PERSONAL_INFO.name} Curriculum Vitae`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cv-print-dialog relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white border border-stone-300 rounded-md shadow-2xl overflow-hidden my-auto">
        {/* Chrome Toolbar (hidden on print) */}
        <div className="print:hidden flex items-center justify-between gap-3 px-5 py-3.5 bg-[#1a1917] text-[#f2efe9] border-b border-stone-800 shrink-0">
          <span className="font-serif text-sm font-medium truncate">
            {PERSONAL_INFO.name} — Curriculum Vitae
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              id="resume-copy-btn"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-sm border border-stone-700 bg-stone-900 hover:bg-stone-800 text-xs text-stone-200 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            {SITE_CONFIG.resumePdfUrl && (
              <a
                href={SITE_CONFIG.resumePdfUrl}
                download
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-sm border border-stone-700 bg-stone-900 hover:bg-stone-800 text-xs text-stone-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Download PDF</span>
              </a>
            )}

            <button
              type="button"
              id="resume-print-btn"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-sm bg-[#14532d] hover:bg-[#166534] text-xs font-medium text-white cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              id="resume-close-btn"
              onClick={onClose}
              aria-label="Close curriculum vitae"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-stone-400 hover:text-white hover:bg-stone-800 cursor-pointer ml-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Printable A4 CV Body */}
        <div className="cv-print-body overflow-y-auto p-8 sm:p-12 bg-white text-[#1a1917] font-sans">
          {/* Header */}
          <header className="pb-5 border-b-2 border-[#14532d] text-center print-avoid-break">
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#1a1917]">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#14532d] mt-1">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-stone-600 mt-2.5">
              <span>{PERSONAL_INFO.location}</span>
              <span>·</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline text-[#14532d]">
                {PERSONAL_INFO.email}
              </a>
              <span>·</span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-[#14532d]"
              >
                linkedin.com/in/{PERSONAL_INFO.linkedinUsername}
              </a>
              <span>·</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-[#14532d]"
              >
                github.com/{PERSONAL_INFO.githubUsername}
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6 print-avoid-break">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14532d] border-b border-stone-300 pb-1 mb-2 font-sans">
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-stone-800">{PERSONAL_INFO.summary}</p>
          </section>

          {/* Education */}
          <section className="mt-6 print-avoid-break">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14532d] border-b border-stone-300 pb-1 mb-2 font-sans">
              Education
            </h2>
            <div className="flex flex-wrap justify-between items-baseline gap-2 text-xs">
              <strong className="font-semibold text-[#1a1917]">{EDUCATION_DATA.degree}</strong>
              <span className="text-stone-600 tabular-nums">
                {EDUCATION_DATA.expectedCompletion || EDUCATION_DATA.level}
              </span>
            </div>
            <p className="text-xs text-stone-700 mt-0.5">
              {EDUCATION_DATA.institution}, {EDUCATION_DATA.location}
            </p>
            <p className="text-[11px] text-stone-700 mt-1 leading-relaxed">
              <strong className="font-semibold text-[#1a1917]">Relevant Coursework:</strong>{' '}
              {EDUCATION_DATA.coursework.join(', ')}.
            </p>
          </section>

          {/* Research Highlight */}
          {thesis && (
            <section className="mt-6 print-avoid-break">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14532d] border-b border-stone-300 pb-1 mb-2 font-sans">
                Featured Research
              </h2>
              <div className="flex flex-wrap justify-between items-baseline gap-2 text-xs">
                <strong className="font-semibold text-[#1a1917]">{thesis.title}</strong>
                <span className="text-stone-600">{thesis.timeline}</span>
              </div>
              <p className="text-[11px] italic text-stone-600 mt-0.5">
                {thesis.role} — {thesis.institution}
              </p>
              <p className="text-xs leading-relaxed text-stone-800 mt-1.5">{thesis.abstract}</p>
            </section>
          )}

          {/* Experience */}
          <section className="mt-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14532d] border-b border-stone-300 pb-1 mb-3 font-sans">
              Experience &amp; Applied Projects
            </h2>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="print-avoid-break">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 text-xs">
                    <strong className="font-semibold text-[#1a1917]">{exp.role}</strong>
                    <span className="text-stone-600 tabular-nums">{exp.period}</span>
                  </div>
                  <p className="text-[11px] italic text-stone-600 mt-0.5">
                    {exp.organization}
                    {exp.platforms ? ` (${exp.platforms})` : ''} · {exp.location}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-stone-800 list-disc list-outside pl-4 leading-relaxed">
                    {exp.description.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="mt-6 print-avoid-break">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14532d] border-b border-stone-300 pb-1 mb-2 font-sans">
              Technical Skills &amp; Tools
            </h2>
            <div className="space-y-1.5 text-xs text-stone-800">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.category} className="leading-relaxed">
                  <strong className="font-semibold text-[#1a1917]">{cat.title}:</strong>{' '}
                  {cat.skills.map((s) => `${s.name} (${s.tools.join(', ')})`).join('; ')}.
                </p>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mt-6 print-avoid-break">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14532d] border-b border-stone-300 pb-1 mb-2 font-sans">
              Certifications &amp; Training
            </h2>
            <ul className="space-y-1 text-xs text-stone-800 list-disc list-outside pl-4">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <strong className="font-semibold text-[#1a1917]">{cert.title}</strong> — {cert.issuer}
                  {cert.period ? ` (${cert.period})` : ''}
                </li>
              ))}
            </ul>
            <p className="text-[11px] italic text-stone-600 mt-4">
              References available upon request.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
