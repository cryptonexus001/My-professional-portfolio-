import React, { useState } from 'react';
import { RESEARCH_PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { 
  FolderGit2, 
  Github, 
  ArrowUpRight
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'academic' | 'agritech' | 'ai'>('all');

  const filteredProjects = RESEARCH_PROJECTS.filter(project => {
    if (activeFilter === 'academic') return project.id === 'final-year-thesis';
    if (activeFilter === 'agritech') return project.id === 'agrospeak-ai' || project.id === 'price-volatility-analyzer';
    if (activeFilter === 'ai') return project.id === 'ai-data-annotation-pipeline' || project.id === 'agrospeak-ai';
    return true;
  });

  return (
    <section id="projects" className="py-24 bg-stone-100/40 dark:bg-stone-900/40 relative border-b border-stone-200 dark:border-stone-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-mono mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PROJECTS & RESEARCH INITIATIVES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
            Key Projects & Applied Data Pipelines
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-2xl">
            Applied analytics, econometric modeling, mobile diagnostics research, and machine learning dataset curation.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 shadow-sm'
            }`}
          >
            All Work ({RESEARCH_PROJECTS.length})
          </button>
          <button
            onClick={() => setActiveFilter('academic')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'academic'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 shadow-sm'
            }`}
          >
            Academic Research
          </button>
          <button
            onClick={() => setActiveFilter('agritech')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'agritech'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 shadow-sm'
            }`}
          >
            AgriTech & Econometrics
          </button>
          <button
            onClick={() => setActiveFilter('ai')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'ai'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 shadow-sm'
            }`}
          >
            AI Data & Annotation
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800/90 hover:border-emerald-500/50 dark:hover:border-emerald-700/50 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Top Badge Strip */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-emerald-700 dark:text-emerald-400 text-[11px] font-mono font-medium">
                    {project.subtitle}
                  </span>
                  <span className="text-xs text-stone-500 font-mono">
                    {project.timeline}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors mb-2">
                  {project.title}
                </h3>

                {/* Institution & Role */}
                <p className="text-xs text-stone-500 dark:text-stone-400 mb-4 flex items-center gap-1.5">
                  <span className="font-semibold text-stone-700 dark:text-stone-300">{project.role}</span>
                  <span>•</span>
                  <span>{project.institution}</span>
                </p>

                {/* Abstract snippet */}
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-5">
                  {project.abstract}
                </p>

                {/* Key Metrics / Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
                  {project.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800/80 text-center shadow-inner">
                      <div className="text-xs sm:text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400 truncate">
                        {m.value}
                      </div>
                      <div className="text-[10px] text-stone-500 dark:text-stone-400 truncate mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom: Tech Stack & Actions */}
              <div>
                <div className="pt-4 border-t border-stone-200 dark:border-stone-800/80 flex flex-wrap gap-1.5 mb-5">
                  {project.tools.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-800"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <a
                    href={project.githubUrl || PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-stone-700 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View Repository (cryptonexus001)</span>
                    <ArrowUpRight className="w-3 h-3 text-stone-400 dark:text-stone-500" />
                  </a>

                  {project.id === 'final-year-thesis' && (
                    <a
                      href="#research"
                      className="inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-semibold"
                    >
                      <span>Read Thesis Details →</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
