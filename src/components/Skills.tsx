import React, { useState } from 'react';
import { SKILL_CATEGORIES, SkillTier } from '../data/portfolioData';
import { Search } from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCategories = SKILL_CATEGORIES.filter(
    (cat) => selectedCategory === 'all' || cat.category === selectedCategory
  );

  const tierStyle = (tier: SkillTier) => {
    switch (tier) {
      case 'Core':
        return 'text-[var(--accent-ink)] bg-[var(--accent-soft)] border-[var(--accent-primary)]/25';
      case 'Proficient':
        return 'text-[var(--text-secondary)] bg-[var(--surface-subtle)] border-[var(--border-hairline)]';
      default:
        return 'text-[var(--text-muted)] bg-transparent border-[var(--border-hairline)]';
    }
  };

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-[var(--surface-subtle)]/40 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              Technical Capabilities
            </p>
            <h2 className="font-serif text-3xl sm:text-[2.15rem] font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
              Skills &amp; Analytical Stack
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Grouped honestly by current depth: Core (daily use), Proficient (project-tested), and Working Knowledge.
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="h-3.5 w-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Filter skills or tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter skills or tools"
              className="w-full h-9 pl-9 pr-3 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
        </div>

        {/* Category Underline Tabs */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[var(--border-hairline)] mb-10">
          <button
            type="button"
            id="filter-skills-all"
            onClick={() => setSelectedCategory('all')}
            className={`relative pb-3 text-xs sm:text-sm transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'font-medium text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Domains
            {selectedCategory === 'all' && (
              <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--accent-primary)]" />
            )}
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.category;
            return (
              <button
                key={cat.category}
                type="button"
                id={`filter-skills-${cat.category}`}
                onClick={() => setSelectedCategory(cat.category)}
                className={`relative pb-3 text-xs sm:text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'font-medium text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.title}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--accent-primary)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Compact 2x2 Editorial Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {filteredCategories.map((categoryBlock) => {
            const query = searchQuery.trim().toLowerCase();
            const matching = categoryBlock.skills.filter((skill) => {
              if (!query) return true;
              return (
                skill.name.toLowerCase().includes(query) ||
                skill.summary.toLowerCase().includes(query) ||
                skill.tools.some((t) => t.toLowerCase().includes(query))
              );
            });

            if (matching.length === 0) return null;

            return (
              <div key={categoryBlock.category} className="space-y-3">
                <div className="pb-2 border-b border-[var(--border-strong)]">
                  <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                    {categoryBlock.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {categoryBlock.description}
                  </p>
                </div>

                <ul className="divide-y divide-[var(--border-hairline)]">
                  {matching.map((skill) => (
                    <li key={skill.name} className="py-3.5 space-y-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-sm border shrink-0 ${tierStyle(
                            skill.tier
                          )}`}
                        >
                          {skill.tier}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        {skill.summary}
                      </p>
                      <p className="text-[11px] font-mono text-[var(--text-secondary)]">
                        {skill.tools.join(' · ')}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
