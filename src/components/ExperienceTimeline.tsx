import React from 'react';
import { EXPERIENCES } from '../data/portfolioData';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  GraduationCap,
  ShieldCheck,
  Bot
} from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  const getExperienceIcon = (type: string) => {
    switch (type) {
      case 'Academic':
        return <GraduationCap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Freelance / Remote':
        return <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />;
      case 'Research & Project':
        return <Bot className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      default:
        return <Briefcase className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
    }
  };

  return (
    <section id="experience" className="py-24 bg-white dark:bg-stone-900/50 relative border-b border-stone-200 dark:border-stone-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>EXPERIENCE & RESEARCH TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
            Work Experience & Research Milestones
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-2xl">
            A chronological track of academic research leadership, remote AI data annotation pipelines, and AgriTech field studies.
          </p>
        </div>

        {/* Timeline List */}
        <div className="max-w-4xl mx-auto space-y-8 relative">
          
          {/* Vertical Connecting Line */}
          <div className="absolute top-4 bottom-4 left-6 sm:left-8 w-0.5 bg-stone-200 dark:bg-stone-800 pointer-events-none" />

          {EXPERIENCES.map((exp) => (
            <div 
              key={exp.id} 
              className="relative flex items-start gap-6 sm:gap-8 group"
            >
              {/* Timeline Icon Node */}
              <div className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 group-hover:border-emerald-500/50 flex items-center justify-center shrink-0 shadow-md transition-all">
                {getExperienceIcon(exp.type)}
              </div>

              {/* Experience Card */}
              <div className="flex-1 p-6 sm:p-8 rounded-3xl bg-stone-50/80 dark:bg-stone-950/90 border border-stone-200 dark:border-stone-800/90 group-hover:border-emerald-400 dark:group-hover:border-emerald-800/40 shadow-sm transition-all space-y-4">
                
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-200 dark:border-stone-800">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30 mb-2 inline-block font-semibold">
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-medium text-stone-700 dark:text-stone-300">
                      {exp.organization}
                      {exp.platforms && (
                        <span className="text-emerald-700 dark:text-emerald-400 font-mono text-xs block sm:inline sm:ml-2">
                          (Platforms: {exp.platforms})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-left sm:text-right space-y-0.5">
                    <div className="flex items-center sm:justify-end gap-1.5 text-xs text-stone-600 dark:text-stone-400 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center sm:justify-end gap-1.5 text-xs text-stone-500 font-mono">
                      <MapPin className="w-3 h-3" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2.5">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0 mt-2"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Highlights and Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {exp.highlights.map((hl, hIdx) => (
                    <span
                      key={hIdx}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-stone-900 border border-emerald-200 dark:border-stone-800 text-[11px] font-mono text-emerald-800 dark:text-emerald-300 font-medium"
                    >
                      ✓ {hl}
                    </span>
                  ))}
                </div>

                {/* Technologies used */}
                <div className="pt-3 border-t border-stone-200 dark:border-stone-800/80 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-200/70 dark:bg-stone-900/60 text-stone-600 dark:text-stone-400 border border-stone-300 dark:border-stone-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
