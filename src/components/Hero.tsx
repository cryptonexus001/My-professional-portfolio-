import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  ArrowRight, 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Check, 
  Activity
} from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section 
      id="hero" 
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-stone-100 via-stone-50 to-stone-100 dark:from-stone-950 dark:via-stone-900 dark:to-stone-950 border-b border-stone-200 dark:border-stone-800/80 transition-colors"
    >
      {/* Background Subtle Grid & Accent Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.08] dark:opacity-[0.04] pointer-events-none" />
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-teal-500/10 dark:bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-7">
            
            {/* Pill Header Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-stone-900/90 border border-emerald-500/30 text-xs text-stone-700 dark:text-stone-300 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">Data Analyst & Researcher</span>
              <span className="text-stone-400 dark:text-stone-600">|</span>
              <span className="text-stone-600 dark:text-stone-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-600 dark:text-stone-500" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100 leading-[1.1]">
                Empirical Research & <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 dark:from-emerald-400 dark:via-teal-300 dark:to-emerald-200">
                  Data-Driven Intelligence
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-stone-700 dark:text-stone-300 font-mono">
                {PERSONAL_INFO.name} <span className="text-emerald-600 dark:text-emerald-500 font-sans font-normal">—</span> {PERSONAL_INFO.tagline}
              </p>
            </div>

            {/* Bio summary paragraph */}
            <p className="text-stone-700 dark:text-stone-300 text-base sm:text-lg leading-relaxed max-w-2xl text-justify sm:text-left">
              Final-year Agricultural Economics researcher at the <span className="text-stone-950 dark:text-stone-100 font-semibold underline decoration-emerald-500/40">University of Ilorin</span>, specializing in statistical analysis, Python data manipulation (Pandas, NumPy, Matplotlib, Seaborn), SQL, and econometric predictive modeling. Experienced in end-to-end quantitative research pipelines and high-accuracy AI data annotation workflows.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#research"
                id="hero-cta-research"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md shadow-emerald-700/20 dark:shadow-emerald-950/60 hover:shadow-emerald-600/30 transition-all group"
              >
                <span>View Thesis & Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                id="hero-cta-resume"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-stone-900/90 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 hover:text-stone-950 dark:hover:text-white font-semibold text-sm border border-stone-300 dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-600 shadow-sm transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Resume / CV</span>
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-social-github"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-xl bg-white dark:bg-stone-900/90 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white border border-stone-300 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-700 shadow-sm transition-all"
                  title="GitHub: cryptonexus001"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-social-linkedin"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl bg-white dark:bg-stone-900/90 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-stone-300 dark:border-stone-800 hover:border-emerald-500/40 dark:hover:border-emerald-800/40 shadow-sm transition-all"
                  title="LinkedIn: habeeb-amoo"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  id="hero-social-email-copy"
                  aria-label="Copy Email"
                  className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-white dark:bg-stone-900/90 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 hover:text-emerald-600 dark:hover:text-emerald-300 border border-stone-300 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-700 text-xs font-mono shadow-sm transition-all cursor-pointer"
                  title="Click to copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Mail className="w-4 h-4" />}
                  <span className="hidden sm:inline">{copiedEmail ? 'Copied!' : 'Email'}</span>
                </button>
              </div>
            </div>

            {/* Quick Profile Micro-Credentials */}
            <div className="pt-4 border-t border-stone-200 dark:border-stone-800/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-stone-600 dark:text-stone-400 font-mono">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>GitHub: @cryptonexus001</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>B.Agric (500L), Univ. of Ilorin</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>95%+ QA Data Annotation</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Terminal & Research Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              
              {/* Card Container */}
              <div className="rounded-2xl bg-white/95 dark:bg-stone-950/90 border border-stone-200 dark:border-stone-800 shadow-xl dark:shadow-2xl p-6 relative overflow-hidden backdrop-blur-xl transition-colors">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-200 dark:border-stone-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                    <span className="text-xs font-mono text-stone-600 dark:text-stone-400 ml-2 font-medium">habeeb_amoo_pipeline.py</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30 font-semibold">
                    STATUS: ACTIVE
                  </span>
                </div>

                {/* Code / Pipeline Simulation Snippet */}
                <div className="font-mono text-xs text-stone-200 space-y-2 bg-stone-950 p-4 rounded-xl border border-stone-800 shadow-inner mb-5">
                  <p className="text-stone-400"># End-to-End Quantitative Pipeline</p>
                  <p className="text-emerald-400">import <span className="text-stone-200">pandas as pd, statsmodels as sm</span></p>
                  <p className="text-stone-300">
                    <span className="text-teal-400">df</span> = pd.read_survey(<span className="text-amber-300">'agri_prod_500L.csv'</span>)
                  </p>
                  <p className="text-stone-300">
                    <span className="text-teal-400">model</span> = sm.OLS(df[<span className="text-amber-300">'yield_output'</span>], df[<span className="text-amber-300">'inputs'</span>]).fit()
                  </p>
                  <div className="pt-2 border-t border-stone-800 text-stone-400 text-[11px] flex justify-between">
                    <span>R² Metric: <span className="text-emerald-400 font-bold">0.894</span></span>
                    <span>p-val: <span className="text-emerald-400 font-bold">&lt; 0.001</span></span>
                    <span>QA Score: <span className="text-emerald-400 font-bold">95%+</span></span>
                  </div>
                </div>

                {/* Key Research Highlights Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {PERSONAL_INFO.stats.map((stat, idx) => (
                    <div 
                      key={idx} 
                      className="p-3 rounded-xl bg-stone-50 dark:bg-stone-900/50 border border-stone-200 dark:border-stone-800/80 hover:border-emerald-500/40 dark:hover:border-emerald-800/40 transition-all"
                    >
                      <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400">
                        {stat.value}
                      </div>
                      <div className="text-xs font-semibold text-stone-800 dark:text-stone-200 mt-0.5">
                        {stat.label}
                      </div>
                      <div className="text-[10px] text-stone-500 dark:text-stone-400 mt-0.5 truncate">
                        {stat.detail}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Interactive Tooltip */}
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-gradient-to-r dark:from-emerald-950/60 dark:to-stone-900/60 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-stone-700 dark:text-stone-300 font-medium">Agricultural Econometrics Focus</span>
                  </div>
                  <a 
                    href="#lab" 
                    className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-semibold inline-flex items-center gap-1 hover:underline"
                  >
                    Try Live Sim →
                  </a>
                </div>

              </div>

              {/* Decorative shadow badge */}
              <div className="absolute -bottom-3 -right-3 -z-10 w-full h-full rounded-2xl bg-emerald-600/10 border border-emerald-500/20 blur-sm pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
