import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Database, Github, ExternalLink, ArrowRight } from 'lucide-react';

/**
 * Clickable featured project card for the portfolio grid.
 * Navigates to the dedicated /projects/:slug case-study page.
 */
const ProjectCard = ({ project }) => {
  const navigate = useNavigate();
  const hasLiveDemo = Boolean(project.links?.liveDemo);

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
      className="group bg-[#0f172a] rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all hover:-translate-y-2 duration-300 flex flex-col shadow-lg overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
    >
      <div className="p-8 pb-0 flex-grow">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 group-hover:scale-110 transition-transform">
            {project.category === 'ai' || project.category === 'ml' ? (
              <Brain size={28} />
            ) : (
              <Database size={28} />
            )}
          </div>
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-slate-500 hover:text-white transition-colors"
              title="View Source Code"
            >
              <Github size={24} />
            </a>
          )}
        </div>

        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono text-cyan-300 bg-cyan-900/20 border border-cyan-900/50 px-3 py-1.5 rounded-full"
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
              className="flex-1 text-center py-4 text-sm font-bold text-white bg-slate-800/30 hover:bg-cyan-600 transition-colors flex items-center justify-center gap-2"
            >
              Live Demo <ExternalLink size={16} />
            </a>
            <div className="w-px bg-slate-800" />
          </>
        )}
        <span className="flex-1 text-center py-4 text-sm font-bold text-cyan-400 group-hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
          Case Study <ArrowRight size={16} />
        </span>
      </div>
    </div>
  );
};

export default ProjectCard;
