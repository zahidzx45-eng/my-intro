import { useState } from 'react';
import { LEARNING_GOALS, SKILL_GROUPS, type SkillCategoryId } from '../data/portfolioData';
import { filterSkillGroups } from '../utils/portfolioValidation';

const FILTER_OPTIONS: Array<{ id: SkillCategoryId | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web Technologies' },
  { id: 'core', label: 'Core Concepts' },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId | 'all'>('all');
  const visibleGroups = filterSkillGroups(SKILL_GROUPS, activeFilter);

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technical Skills &amp; Learning Goals
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Foundational programming languages, web technologies, and computer science concepts applied across academic and personal software builds.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#111827] p-1 self-start md:self-auto"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#38BDF8] text-[#0B0F19] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Skill Groups */}
      <div className="mt-10 space-y-10">
        {visibleGroups.map((group) => (
          <div key={group.id}>
            <div className="flex flex-col gap-1 border-b border-slate-800/80 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-lg font-semibold text-white">
                {group.title}
              </h3>
              <p className="text-xs text-slate-400">{group.subtitle}</p>
            </div>

            <div
              className={`mt-5 grid gap-4 ${
                group.items.length === 3
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {group.items.map((skill) => (
                <article
                  key={skill.name}
                  className="group rounded-xl border border-slate-800/90 bg-[#111827] p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-display text-base font-semibold text-white transition-colors duration-150 group-hover:text-[#38BDF8]">
                      {skill.name}
                    </h4>
                    <span className="font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
                      {skill.proficiency}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {skill.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Distinct Current Learning Goals Highlight Box */}
      <div className="mt-12 rounded-xl border border-[#38BDF8]/30 bg-[#111827] p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-display text-xl font-semibold text-white">
            Current Learning Goals
          </h3>
          <span className="text-xs font-medium text-[#38BDF8]">
            Active Engineering Roadmap
          </span>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {LEARNING_GOALS.map((goal, index) => (
            <li key={goal} className="border-t border-slate-800 pt-4">
              <span className="font-mono text-xs font-medium text-[#38BDF8] tabular-nums">
                0{index + 1}.
              </span>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{goal}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
