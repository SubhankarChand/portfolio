import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Globe, ExternalLink, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

const ACCENT_THEMES = {
  mobile: {
    topBar: 'from-emerald-400 via-cyan-400 to-blue-500',
    cardGlow: 'hover:border-emerald-400/50 hover:shadow-[0_0_35px_rgba(16,185,129,0.14)]',
    iconBox: 'bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 text-emerald-300 border-emerald-400/30',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    dot: 'bg-emerald-400',
    subtitle: 'text-emerald-300',
    tag: 'text-emerald-200 bg-emerald-950/60 border-emerald-700/50',
    button: 'from-emerald-500 via-cyan-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 shadow-emerald-500/20',
  },
  web: {
    topBar: 'from-violet-500 via-fuchsia-500 to-cyan-400',
    cardGlow: 'hover:border-violet-400/50 hover:shadow-[0_0_35px_rgba(139,92,246,0.16)]',
    iconBox: 'bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-300 border-violet-400/30',
    badge: 'bg-violet-500/15 text-violet-200 border-violet-400/30',
    dot: 'bg-violet-400',
    subtitle: 'text-violet-300',
    tag: 'text-violet-200 bg-violet-950/60 border-violet-700/50',
    button: 'from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 shadow-violet-500/20',
  },
};

/**
 * Richly styled product / client-work card with distinct color accents,
 * key deliverables, tech stack, live link, and project-order CTA.
 */
const LiveWorkCard = ({ work }) => {
  const isMobile = work.type === 'mobile';
  const Icon = isMobile ? Smartphone : Globe;
  const theme = ACCENT_THEMES[work.type] || ACCENT_THEMES.web;

  return (
    <div
      className={`bg-slate-900/80 backdrop-blur-sm rounded-3xl border border-slate-800 ${theme.cardGlow} transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl`}
    >
      {/* Colorful top gradient bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topBar}`} />

      <div className="p-7 sm:p-8 flex-grow flex flex-col justify-between">
        <div>
          {/* Header & Status Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3.5">
              <div className={`p-3 rounded-2xl border ${theme.iconBox}`}>
                <Icon size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">{work.title}</h3>
                <p className="text-xs font-mono text-slate-400">{work.platform}</p>
              </div>
            </div>

            <span className={`inline-flex items-center gap-2 text-xs font-mono font-medium px-3 py-1 rounded-full border ${theme.badge}`}>
              <span className={`h-2 w-2 rounded-full ${theme.dot}`} />
              {work.badge}
            </span>
          </div>

          <p className={`text-xs font-mono uppercase tracking-wider mb-2.5 flex items-center gap-1.5 ${theme.subtitle}`}>
            <Sparkles size={13} />
            {work.subtitle}
          </p>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
            {work.summary}
          </p>

          {/* Key Features / Deliverables */}
          <div className="space-y-3 mb-6">
            {work.highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0b1329]/80 border border-slate-800/80"
              >
                <CheckCircle2 size={17} className={`${theme.subtitle} shrink-0 mt-0.5`} />
                <div className="text-sm leading-relaxed">
                  <span className="font-semibold text-white">{item.label}: </span>
                  <span className="text-slate-400">{item.detail}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-7">
            {work.techStack.map((tech) => (
              <span
                key={tech}
                className={`text-xs font-mono px-3 py-1 rounded-full border ${theme.tag}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-5 border-t border-slate-800/80">
          <a
            href={work.primaryCta.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r ${theme.button} shadow-lg transition-all`}
          >
            {work.primaryCta.label}
            <ExternalLink size={16} />
          </a>
          <Link
            to={`/start-project?type=${encodeURIComponent(
              isMobile ? 'Mobile App (Android)' : 'Web Application'
            )}&ref=${encodeURIComponent(work.title)}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border border-slate-700 bg-slate-800/50 text-slate-200 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Order Similar
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LiveWorkCard;
