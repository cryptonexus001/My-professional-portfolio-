import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { 
  BarChart3, 
  Database, 
  Cpu, 
  Target, 
  Sparkles, 
  Search, 
  Layers, 
  Code
} from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'analysis':
        return <BarChart3 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'engineering':
        return <Database className="w-4 h-4 text-teal-600 dark:text-teal-400" />;
      case 'tools':
        return <Cpu className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'competencies':
        return <Target className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      default:
        return <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const filteredCategories = SKILL_CATEGORIES.filter((cat) => {
    if (selectedCategory !== 'all' && cat.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <section id="skills" className="py-24 bg-white dark:bg-stone-900/50 relative border-b border-stone-200 dark:border-stone-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TECHNICAL SKILLS & TOOLING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
            Data Science, Econometrics & AI Data Stacks
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-stone-400 max-w-2xl">
            A comprehensive matrix of technical tools, analytical frameworks, and research competencies applied across academic and industry datasets.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-stone-200 dark:border-stone-800">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              id="filter-skills-all"
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-700/20 dark:shadow-emerald-950/50'
                  : 'bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-stone-800'
              }`}
            >
              All Capabilities
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.category}
                id={`filter-skills-${cat.category}`}
                onClick={() => setSelectedCategory(cat.category)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.category
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-700/20 dark:shadow-emerald-950/50'
                    : 'bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-stone-800'
              }`}
              >
                {getCategoryIcon(cat.category)}
                <span>{cat.title.split('&')[0].trim()}</span>
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-stone-400 dark:text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. Pandas, SQL)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-stone-50 dark:bg-stone-950/80 border border-stone-300 dark:border-stone-800 rounded-xl text-xs text-stone-900 dark:text-stone-200 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:border-emerald-500 transition-colors shadow-inner"
            />
          </div>

        </div>

        {/* Skill Category Blocks */}
        <div className="space-y-12">
          {filteredCategories.map((categoryBlock) => {
            const matchingSkills = categoryBlock.skills.filter((skill) => {
              if (!searchQuery.trim()) return true;
              const query = searchQuery.toLowerCase();
              return (
                skill.name.toLowerCase().includes(query) ||
                skill.description.toLowerCase().includes(query) ||
                skill.tags.some((t) => t.toLowerCase().includes(query))
              );
            });

            if (matchingSkills.length === 0) return null;

            return (
              <div key={categoryBlock.category} className="space-y-4">
                
                {/* Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-stone-200 dark:border-stone-800/80">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
                      {getCategoryIcon(categoryBlock.category)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                        {categoryBlock.title}
                      </h3>
                      <p className="text-xs text-stone-600 dark:text-stone-400">
                        {categoryBlock.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-500/20 self-start sm:self-auto font-medium">
                    {matchingSkills.length} competencies
                  </span>
                </div>

                {/* Skill Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {matchingSkills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-stone-50/80 dark:bg-stone-950/80 border border-stone-200 dark:border-stone-800/90 hover:border-emerald-500/50 dark:hover:border-emerald-700/50 hover:bg-white dark:hover:bg-stone-900/90 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
                    >
                      <div>
                        {/* Top: Skill Title & Level */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                            {skill.name}
                          </h4>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border shrink-0 ${
                            skill.level === 'Expert'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
                              : 'bg-stone-200 dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700'
                          }`}>
                            {skill.level}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed mb-4">
                          {skill.description}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="pt-3 border-t border-stone-200 dark:border-stone-800/80 flex flex-wrap gap-1.5">
                        {skill.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-200/70 dark:bg-stone-900 text-stone-700 dark:text-stone-300 border border-stone-300/70 dark:border-stone-800 group-hover:border-stone-400 dark:group-hover:border-stone-700 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

        {/* Skill Stacks Summary Footer Strip */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-stone-100 via-stone-50 to-stone-100 dark:from-stone-950 dark:via-stone-900 dark:to-stone-950 border border-stone-200 dark:border-stone-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-mono font-bold text-lg shrink-0 shadow-inner">
              <Code className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm">
                Python & SQL Data Processing Pipeline
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Reproducible code in Jupyter Notebooks & Google Colab with Git version control.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <a
              href="#lab"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow transition-all"
            >
              Interactive Data Lab →
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
