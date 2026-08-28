import React from 'react';
import { EDUCATION_DATA, CERTIFICATIONS } from '../data/portfolioData';
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  CheckCircle2, 
  MapPin, 
  ShieldCheck,
  FileCheck2
} from 'lucide-react';

export const EducationCertifications: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-stone-100/40 dark:bg-stone-950 relative border-b border-stone-200 dark:border-stone-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
            Education & Professional Certifications
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-2xl">
            Formal undergraduate training in agricultural economics, quantitative research, and certified data engineering programs.
          </p>
        </div>

        {/* Two-Column Grid: Education & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Higher Education (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-3xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 shadow-sm backdrop-blur-xl relative overflow-hidden space-y-6">
              
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30 text-xs font-mono font-medium mb-2 inline-block">
                    {EDUCATION_DATA.level}
                  </span>
                  <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <div className="text-base font-medium text-emerald-700 dark:text-emerald-400 mt-1">
                    {EDUCATION_DATA.institution}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-400 font-mono self-start sm:self-auto bg-stone-50 dark:bg-stone-950 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-800 shadow-xs">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500" />
                  <span>{EDUCATION_DATA.location}</span>
                </div>
              </div>

              {/* Coursework Block */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold font-mono text-stone-700 dark:text-stone-300 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Relevant Specialized Coursework</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {EDUCATION_DATA.coursework.map((course, idx) => (
                    <div 
                      key={idx}
                      className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800/80 flex items-center gap-2.5 text-xs text-stone-700 dark:text-stone-300 hover:border-emerald-400 dark:hover:border-emerald-800/40 transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="font-medium">{course}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Research Emphasis Note */}
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-500/20 text-xs text-stone-700 dark:text-stone-300 flex items-start gap-3">
                <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-emerald-800 dark:text-emerald-300">Undergraduate Research Standing:</span> Final year lead student researcher focusing on quantitative modeling, production economics efficiency, and price volatility analytics.
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Certifications & Training (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold font-mono text-stone-700 dark:text-stone-300 uppercase tracking-wider">
                <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Certifications & Specialized Training</span>
              </div>

              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 hover:border-emerald-400 dark:hover:border-emerald-700/40 shadow-sm hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-mono font-bold text-xs">
                      0{idx + 1}
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-950 text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-800">
                      Verified Program
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                    {cert.details}
                  </p>
                </div>
              ))}

              {/* Platform Verification Card */}
              <div className="p-5 rounded-3xl bg-gradient-to-r from-stone-100 via-white to-stone-100 dark:from-stone-950 dark:via-stone-900 dark:to-stone-950 border border-stone-200 dark:border-stone-800 space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Quality Assurance Benchmark</span>
                </div>
                <p className="text-xs text-stone-700 dark:text-stone-300">
                  Certified testing and labeling specialist on <strong className="text-stone-950 dark:text-stone-100">uTest & Prism Labeller</strong> maintaining a verified &gt;95% accuracy score across multimodal datasets.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
