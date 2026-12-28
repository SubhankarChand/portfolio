import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Globe, Smartphone, Workflow, CalendarClock, ArrowRight, Handshake } from 'lucide-react';

const SERVICES = [
  {
    title: 'AI & RAG Systems',
    description: 'Custom LLM assistants, document Q&A, vector search pipelines, and prompt optimization.',
    icon: Brain,
    accent: 'from-cyan-500/20 to-blue-500/20 text-cyan-300 border-cyan-500/30',
    typeParam: 'AI / RAG System',
  },
  {
    title: 'Full-Stack Websites',
    description: 'Fast React SPAs, NGO/business websites, payment QR workflows, SEO, and deployment.',
    icon: Globe,
    accent: 'from-violet-500/20 to-fuchsia-500/20 text-violet-300 border-violet-500/30',
    typeParam: 'Web Application',
  },
  {
    title: 'Native Android Apps',
    description: 'Modern Kotlin + Jetpack Compose apps with offline-first storage and clean Material 3 UI.',
    icon: Smartphone,
    accent: 'from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/30',
    typeParam: 'Mobile App (Android)',
  },
  {
    title: 'AI Automation & APIs',
    description: 'FastAPI/Flask backends, n8n workflow automation, and third-party API integrations.',
    icon: Workflow,
    accent: 'from-amber-500/20 to-orange-500/20 text-amber-300 border-amber-500/30',
    typeParam: 'AI Automation / API',
  },
];

/**
 * Displays freelance services, collaboration options, and direct CTAs
 * to start a project or request a live meeting slot.
 */
const CollaborationServices = () => {
  return (
    <section className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-3 py-1 rounded-full mb-3">
            <Handshake size={14} />
            Freelance & Collaboration
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            What I Can Build For You
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-1 max-w-2xl">
            Open for freelance projects, MVP builds, and technical collaborations—from scoping to live deployment.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/start-project?meeting=true"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm border border-violet-500/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20 hover:border-violet-400 transition-all"
          >
            <CalendarClock size={17} />
            Request Live Meeting
          </Link>
          <Link
            to="/start-project"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all"
          >
            Start a Project
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <Link
              key={service.title}
              to={`/start-project?type=${encodeURIComponent(service.typeParam)}`}
              className="group bg-slate-900/75 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className={`inline-flex p-3 rounded-xl border bg-gradient-to-br mb-4 ${service.accent}`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 group-hover:gap-2.5 transition-all">
                Request this build <ArrowRight size={13} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default CollaborationServices;
