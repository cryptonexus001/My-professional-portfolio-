import React, { useState } from 'react';
import { RESEARCH_PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { 
  GraduationCap, 
  ArrowUpRight, 
  CheckCircle2, 
  BarChart2, 
  Layers, 
  Github, 
  BookOpen, 
  Lightbulb, 
  Cpu, 
  FileCheck 
} from 'lucide-react';

export const ResearchShowcase: React.FC = () => {
  const thesis = RESEARCH_PROJECTS.find(p => p.id === 'final-year-thesis') || RESEARCH_PROJECTS[0];
  const [activeTab, setActiveTab] = useState<'methodology' | 'findings' | 'pipeline'>('methodology');

  return (
    <section id="research" className="py-24 bg-stone-100/60 dark:bg-stone-950 relative border-b border-stone-200 dark:border-stone-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>FEATURED ACADEMIC RESEARCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
            Empirical Economic Analysis & Predictive Modeling
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-2xl">
            Lead Student Researcher at Department of Agricultural Economics, University of Ilorin (Final Year / 500 Level).
          </p>
        </div>

        {/* Featured Research Card */}
        <div className="rounded-3xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 p-6 sm:p-10 shadow-lg dark:shadow-none backdrop-blur-xl relative overflow-hidden transition-colors">
          
          {/* Subtle gradient banner */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Title & Metadata Top Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-stone-200 dark:border-stone-800">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30 text-xs font-mono font-medium">
                  {thesis.subtitle}
                </span>
                <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                  {thesis.timeline}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 leading-snug">
                {thesis.title}
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-400 flex items-center gap-2">
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{thesis.role}</span>
                <span>•</span>
                <span>{thesis.institution}</span>
              </p>
            </div>

            {/* Quick Metrics Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {thesis.metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800/90 text-center shadow-sm">
                  <div className="text-base font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {m.value}
                  </div>
                  <div className="text-[10px] text-stone-600 dark:text-stone-400 font-medium mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Research Abstract Box */}
          <div className="my-8 p-6 rounded-2xl bg-stone-50/80 dark:bg-stone-950/90 border border-stone-200 dark:border-stone-800/90 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Research Abstract & Objective</span>
            </div>
            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed text-justify sm:text-left">
              {thesis.abstract}
            </p>
          </div>

          {/* Tabbed In-Depth View: Methodology / Key Findings / Technical Pipeline */}
          <div className="space-y-6">
            
            {/* Tabs Selector */}
            <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
              <button
                onClick={() => setActiveTab('methodology')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'methodology'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Methodology & Data Prep</span>
              </button>

              <button
                onClick={() => setActiveTab('findings')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'findings'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Empirical Findings & Policy</span>
              </button>

              <button
                onClick={() => setActiveTab('pipeline')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'pipeline'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Econometric Formulas & Stacks</span>
              </button>
            </div>

            {/* Tab 1: Methodology */}
            {activeTab === 'methodology' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {thesis.methodology.map((step, idx) => (
                  <div 
                    key={idx}
                    className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800 flex items-start gap-3.5"
                  >
                    <div className="w-6 h-6 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30 flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 2: Findings */}
            {activeTab === 'findings' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {thesis.keyFindings.map((finding, idx) => (
                    <div 
                      key={idx}
                      className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800 hover:border-emerald-400 dark:hover:border-emerald-800/40 space-y-3 shadow-sm"
                    >
                      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Insight 0{idx + 1}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        {finding}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-500/20 text-xs sm:text-sm text-stone-800 dark:text-stone-300 flex items-start gap-3">
                  <FileCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-emerald-800 dark:text-emerald-300">Policy Recommendation for Farm Managers:</span> Authored practical recommendations emphasizing optimal input ratio balancing to prevent diminishing marginal returns, alongside micro-warehouse storage adoption to mitigate cyclical post-harvest grain price collapses.
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Pipeline & Econometric Formulation */}
            {activeTab === 'pipeline' && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-stone-900 dark:bg-stone-950/90 border border-stone-800 font-mono text-xs text-stone-200 space-y-3">
                  <div className="text-emerald-400 font-bold text-xs uppercase tracking-wider">
                    // Mathematical Model Specification (Cobb-Douglas Production Formulation)
                  </div>
                  <div className="p-3 rounded-lg bg-stone-950 text-emerald-300 border border-stone-800 text-xs sm:text-sm overflow-x-auto">
                    <code>ln(Y) = β₀ + β₁ ln(Fertilizer) + β₂ ln(Labor) + β₃ ln(Capital) + β₄ (Rainfall) + ε</code>
                  </div>
                  <div className="text-stone-400 text-[11px] leading-relaxed">
                    Where <span className="text-stone-200">Y</span> represents total crop output (tons), <span className="text-stone-200">β₁ - β₄</span> represent output elasticities of production, and <span className="text-stone-200">ε</span> is the stochastic disturbance term. Evaluated using Ordinary Least Squares (OLS) regression with heteroskedasticity-robust standard errors.
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {thesis.tools.map((tool, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs font-mono text-emerald-700 dark:text-emerald-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Research Card Bottom Strip */}
          <div className="mt-8 pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400"></span>
              <span>Conducted at Department of Agricultural Economics, University of Ilorin</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-100 dark:bg-stone-900 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-300 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-xs font-semibold transition-all shadow-sm"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repositories</span>
                <ArrowUpRight className="w-3 h-3 text-stone-400 dark:text-stone-500" />
              </a>

              <a
                href="#lab"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow transition-all"
              >
                <BarChart2 className="w-3.5 h-3.5" />
                <span>Explore Interactive Model</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
