import React from 'react';
import { ArrowRight, ArrowDown, Layers } from 'lucide-react';

/**
 * Renders a responsive step-by-step system architecture pipeline
 * for a project's case-study page.
 */
const ArchitectureDiagram = ({ stages = [] }) => {
  if (!stages.length) return null;

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-6">
        <Layers size={15} />
        <span>End-to-End Data & Inference Flow</span>
      </div>

      <div className="flex flex-col lg:flex-row items-stretch justify-between gap-4">
        {stages.map((node, index) => (
          <React.Fragment key={node.stage}>
            <div className="flex-1 bg-[#0f172a] border border-slate-700/80 hover:border-cyan-500/50 rounded-xl p-4 transition-colors flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-mono font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-md mb-2.5">
                  {node.stage}
                </span>
                <h4 className="text-sm font-bold text-white mb-1.5 leading-snug">
                  {node.title}
                </h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {node.detail}
              </p>
            </div>

            {index < stages.length - 1 && (
              <div className="flex items-center justify-center text-cyan-500/70 shrink-0 py-1 lg:py-0">
                <ArrowDown size={18} className="lg:hidden" />
                <ArrowRight size={18} className="hidden lg:block" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
