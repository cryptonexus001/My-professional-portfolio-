import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  Sparkles, 
  MapPin, 
  Github, 
  BookOpen, 
  Layers, 
  BrainCircuit,
  Award
} from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-stone-100/50 dark:bg-stone-950 relative border-b border-stone-200 dark:border-stone-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BIOGRAPHY & RESEARCH PROFILE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
            Bridging Economic Theory, Data Pipelines & AI Workflows
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-2xl">
            A comprehensive overview of my academic research, technical discipline, and analytical methodologies.
          </p>
        </div>

        {/* Grid Layout: Biography Narrative & Core Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Biography Narrative (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 shadow-sm backdrop-blur-sm space-y-5 transition-colors">
              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>Professional Background</span>
              </h3>
              
              <p className="text-stone-700 dark:text-stone-300 text-base leading-relaxed text-justify sm:text-left">
                I am a detail-oriented <strong className="text-stone-950 dark:text-stone-100 font-semibold">Data Analyst</strong> and final-year <strong className="text-stone-950 dark:text-stone-100 font-semibold">Agricultural Economics undergraduate at the University of Ilorin</strong> (500 Level). My work lies at the intersection of empirical economic research, statistical data manipulation, and high-precision AI data workflows.
              </p>

              <p className="text-stone-700 dark:text-stone-300 text-base leading-relaxed text-justify sm:text-left">
                Throughout my academic career and hands-on freelance initiatives, I have developed expertise in managing end-to-end quantitative pipelines: from collecting and wrangling raw socioeconomic survey records, to engineering clean tabular datasets using <strong className="text-stone-950 dark:text-stone-100 font-semibold">Python (Pandas, NumPy)</strong> and <strong className="text-stone-950 dark:text-stone-100 font-semibold">SQL</strong>, formulating econometric regression equations (OLS, Cobb-Douglas production functions), and publishing actionable data visualizations with <strong className="text-stone-950 dark:text-stone-100 font-semibold">Matplotlib and Seaborn</strong>.
              </p>

              <p className="text-stone-700 dark:text-stone-300 text-base leading-relaxed text-justify sm:text-left">
                In parallel, I have contributed to AI and computer vision model training workflows on platforms like <strong className="text-stone-950 dark:text-stone-100 font-semibold">uTest, GoTranscript, and Prism Labeller</strong>. By executing rigorous quality assurance audits and writing automated Python text-processing scripts, I consistently maintain a <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">95%+ QA accuracy benchmark</strong> across high-volume multimodal datasets.
              </p>

              {/* Highlight Callout Box */}
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 flex items-start gap-3.5">
                <BrainCircuit className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-stone-800 dark:text-stone-300">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-300">Analytical Philosophy:</span> Data is only as valuable as the decisions it enables. Whether analyzing smallholder input-output elasticities or validating computer vision polygon labels, I prioritize methodological rigor, outlier transparency, and reproducible code.
                </div>
              </div>

              {/* Quick Info Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 space-y-1">
                  <span className="text-stone-500 font-mono block">Location:</span>
                  <div className="font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 space-y-1">
                  <span className="text-stone-500 font-mono block">Institution:</span>
                  <div className="font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>University of Ilorin (B.Agric)</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 space-y-1">
                  <span className="text-stone-500 font-mono block">Email:</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline truncate block">
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 space-y-1">
                  <span className="text-stone-500 font-mono block">Profiles:</span>
                  <div className="flex items-center gap-3 font-semibold text-stone-800 dark:text-stone-200">
                    <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1">
                      <Github className="w-3.5 h-3.5" />
                      <span>cryptonexus001</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right 5 Cols: Core Value Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-sm font-bold text-stone-700 dark:text-stone-300 font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Core Methodological Pillars</span>
            </div>

            {PERSONAL_INFO.coreValues.map((value, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900/50 border border-stone-200 dark:border-stone-800 hover:border-emerald-400 dark:hover:border-emerald-800/40 hover:shadow-md dark:hover:bg-stone-900/80 transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-mono font-bold text-xs group-hover:scale-105 transition-transform">
                    0{idx + 1}
                  </div>
                  <h4 className="font-bold text-stone-900 dark:text-stone-100 text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                    {value.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed pl-11">
                  {value.desc}
                </p>
              </div>
            ))}

            {/* Quick Quote / Testimonial Style Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-100/70 via-stone-100 to-stone-50 dark:from-emerald-950/50 dark:via-stone-900 dark:to-stone-950 border border-emerald-200 dark:border-emerald-500/30 text-stone-700 dark:text-stone-300 text-xs sm:text-sm space-y-2 shadow-sm">
              <div className="font-semibold text-emerald-800 dark:text-emerald-300 font-mono uppercase tracking-wider text-[11px]">
                Research Mission
              </div>
              <p className="italic text-stone-700 dark:text-stone-300 leading-relaxed">
                "Empowering smallholder farmers, agribusinesses, and AI teams by turning messy real-world data into clear statistical evidence and operational models."
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
