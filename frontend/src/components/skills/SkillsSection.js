import React from 'react';
import { Brain, BarChart3, Server, Database, Wrench } from 'lucide-react';
import { skillsCategories, PROFICIENCY_LEVELS } from '../../data/skillsCategories';
import FloatingSkills from '../../FloatingSkills';

const CATEGORY_ICONS = {
  brain: Brain,
  chart: BarChart3,
  server: Server,
  database: Database,
  wrench: Wrench,
};

const LEVEL_STYLES = {
  [PROFICIENCY_LEVELS.STRONG]: {
    dot: 'bg-cyan-400',
    badge: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
    shortLabel: 'Strong',
  },
  [PROFICIENCY_LEVELS.PRACTICAL]: {
    dot: 'bg-blue-400',
    badge: 'text-blue-300 bg-blue-500/10 border-blue-500/25',
    shortLabel: 'Practical',
  },
  [PROFICIENCY_LEVELS.LEARNING]: {
    dot: 'bg-amber-400',
    badge: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
    shortLabel: 'Learning',
  },
};

/**
 * Displays the 5 focused AI Engineer skill categories with a 3-tier
 * qualitative proficiency indicator (no arbitrary percentage bars).
 */
const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-[#0b1329]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-3xl font-bold text-white">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-mono pr-2">
              01.
            </span>
            Technical Arsenal
          </h2>
          <div className="h-px bg-slate-800 flex-grow" />
        </div>

        {/* Proficiency Legend */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-5 mb-12 text-xs font-mono">
          <span className="text-slate-400 uppercase tracking-wider">Proficiency:</span>
          {Object.values(PROFICIENCY_LEVELS).map((level) => {
            const style = LEVEL_STYLES[level];
            return (
              <span
                key={level}
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${style.badge}`}
              >
                <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                {level}
              </span>
            );
          })}
        </div>

        {/* 5 Focused Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconKey] || Brain;

            return (
              <div
                key={category.id}
                className="bg-slate-800/90 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20 hover:-translate-y-1 transition-all duration-300 group flex flex-col"
              >
                <div className="flex items-center gap-3 mb-5 border-b border-slate-700 pb-4">
                  <div className="p-2.5 bg-cyan-500/10 rounded-lg text-cyan-400 group-hover:scale-110 transition-transform">
                    <Icon size={22} />
                  </div>
                  <h4 className="font-bold text-white text-lg">{category.title}</h4>
                </div>

                <ul className="space-y-2.5 flex-grow">
                  {category.skills.map((skill) => {
                    const style = LEVEL_STYLES[skill.level];
                    return (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-3 px-3 py-2 bg-slate-900/90 rounded-lg border border-slate-800/80"
                      >
                        <span className="text-sm font-medium text-slate-200">
                          {skill.name}
                        </span>
                        <span
                          title={skill.level}
                          className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-full border shrink-0 ${style.badge}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                          {style.shortLabel}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <FloatingSkills />
    </section>
  );
};

export default SkillsSection;
