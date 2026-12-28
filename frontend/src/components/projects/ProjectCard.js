import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Database, Github, ExternalLink, ArrowRight } from 'lucide-react';

const CARD_THEMES = {
  cyan: {
    bar: 'from-cyan-400 to-blue-500',
    hover: 'hover:border-cyan-400/50 hover:shadow-[0_10px_30px_rgba(34,211,238,0.12)]',
    icon: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    pill: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  },
  violet: {
    bar: 'from-violet-500 to-fuchsia-500',
    hover: 'hover:border-violet-400/50 hover:shadow-[0_10px_30px_rgba(139,92,246,0.14)]',
    icon: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    pill: 'text-violet-300 bg-violet-500/10 border-violet-500/25',
  },
  emerald: {
    bar: 'from-emerald-400 to-teal-500',
    hover: 'hover:border-emerald-400/50 hover:shadow-[0_10px_30px_rgba(16,185,129,0.12)]',
    icon: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    pill: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  },
  blue: {
    bar: 'from-blue-400 to-indigo-500',
    hover: 'hover:border-blue-400/50 hover:shadow-[0_10px_30px_rgba(59,130,246,0.14)]',
    icon: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    pill: 'text-blue-300 bg-blue-500/10 border-blue-500/25',
  },
  amber: {
    bar: 'from-amber-400 to-orange-500',
    hover: 'hover:border-amber-400/50 hover:shadow-[0_10px_30px_rgba(245,158,11,0.12)]',
    icon: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    pill: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
  },
};

/**
 * Clickable featured project card for the portfolio grid.
 * Navigates to the dedicated /projects/:slug case-study page.
 */
const ProjectCard = ({ project }) => {
  const navigate = useNavigate();
  const hasLiveDemo = Boolean(project.links?.liveDemo);
  const theme = CARD_THEMES[project.accent] || CARD_THEMES.cyan;

  const openCaseStudy = () => {
    navigate(`/projects/${project.slug}`);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openCaseStudy}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCaseStudy();
        }
      }}
      className={`group bg-[#0f172a] rounded-2xl border border-slate-800 ${theme.hover} transition-all hover:-translate-y-1.5 duration-300 flex flex-col shadow-lg overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400/60`}
    >
      {/* Accent Top Bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${theme.bar}`} />

      <div className="p-7 pb-0 flex-grow">
        <div className="flex justify-between items-start gap-3 mb-5">
          <div className="flex items-center gap-3 flex-wrap">
            <div className={`p-2.5 rounded-xl border group-hover:scale-105 transition-transform ${theme.icon}`}>
              {project.category === 'ai' || project.category === 'ml' ? (
                <Brain size={24} />
              ) : (
                <Database size={24} />
              )}
            </div>
            {project.highlight && (
              <span className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${theme.pill}`}>
                {project.highlight}
              </span>
            )}
          </div>
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-slate-500 hover:text-white transition-colors shrink-0"
              title="View Source Code"
            >
              <Github size={22} />
            </a>
          )}
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm mb-5 leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-7">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono text-slate-300 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto flex border-t border-slate-800">
        {hasLiveDemo && (
          <>
            <a
              href={project.links.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 text-center py-3.5 text-sm font-bold text-white bg-slate-800/40 hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2"
            >
              Live Demo <ExternalLink size={15} />
            </a>
            <div className="w-px bg-slate-800" />
          </>
        )}
        <span className="flex-1 text-center py-3.5 text-sm font-bold text-cyan-400 group-hover:bg-slate-800/60 transition-colors flex items-center justify-center gap-2">
          Case Study <ArrowRight size={15} />
        </span>
      </div>
    </div>
  );
};

export default ProjectCard;
