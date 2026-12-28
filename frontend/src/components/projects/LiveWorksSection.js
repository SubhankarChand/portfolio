import React from 'react';
import { Smartphone, Globe, ExternalLink, CheckCircle2, Briefcase, ArrowRight } from 'lucide-react';
import { liveWorksData } from '../../data/liveWorksData';

/**
 * Showcases shipped production apps and client websites (FocusLock & Holy Mission)
 * along with a freelance / project-order call to action.
 */
const LiveWorksSection = () => {
  return (
    <section id="live-works" className="py-24 bg-[#0b1329] border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-3xl font-bold text-white">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-mono pr-2">
              04.
            </span>
            Live Products & Client Work
          </h2>
          <div className="h-px bg-slate-800 flex-grow" />
        </div>

        <p className="text-slate-400 max-w-2xl mb-14 text-sm sm:text-base leading-relaxed">
          Beyond AI research and prototypes, I build and ship complete applications and websites to production—available for users today and open for freelance or custom project builds.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {liveWorksData.map((work) => {
            const isMobile = work.type === 'mobile';
            const Icon = isMobile ? Smartphone : Globe;

            return (
              <div
                key={work.id}
                className="bg-[#0f172a] rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 p-7 sm:p-8 flex flex-col justify-between shadow-lg"
              >
                <div>
                  {/* Header & Live Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20">
                        <Icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{work.title}</h3>
                        <p className="text-xs font-mono text-slate-400">{work.platform}</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {work.badge}
                    </span>
                  </div>

                  <p className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                    {work.subtitle}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {work.summary}
                  </p>

                  {/* Key Features / Deliverables */}
                  <ul className="space-y-3 mb-6">
                    {work.highlights.map((item) => (
                      <li key={item.label} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-white">{item.label}: </span>
                          <span className="text-slate-400">{item.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {work.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-cyan-300 bg-cyan-900/20 border border-cyan-900/50 px-2.5 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-5 border-t border-slate-800">
                  <a
                    href={work.primaryCta.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all"
                  >
                    {work.primaryCta.label}
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-cyan-400 transition-colors"
                  >
                    Order Similar
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Freelance & Project Orders Banner */}
        <div className="bg-slate-900/70 border border-cyan-500/25 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20 shrink-0">
              <Briefcase size={24} />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                Available for Freelance & Custom Project Builds
              </h3>
              <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
                Need an AI/RAG system, a production website, or a native Android app? I handle architecture, development, and deployment end-to-end.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:text-white transition-all shrink-0"
          >
            Start a Project
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default LiveWorksSection;
