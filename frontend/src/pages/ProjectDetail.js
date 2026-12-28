import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
  Target,
  Wrench,
  UserCheck,
} from 'lucide-react';
import { getProjectBySlug } from '../data/projectsData';
import ArchitectureDiagram from '../components/projects/ArchitectureDiagram';
import ProjectMediaGallery from '../components/projects/ProjectMediaGallery';
import Footer from '../Footer';

/**
 * Dedicated project case-study page (/projects/:slug) covering overview,
 * problem statement, motivation, architecture, stack, contribution,
 * implementation details, screenshots/video, challenges, and links.
 */
const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const handleBackToProjects = () => {
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0f172a] text-slate-300 px-6 text-center">
        <h1 className="text-3xl font-bold text-white mb-3">Project Not Found</h1>
        <p className="text-slate-400 mb-8">
          The requested case study could not be found.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white font-semibold rounded-full hover:bg-cyan-400 transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white">
      {/* Sticky Case-Study Top Bar */}
      <header className="sticky top-0 z-40 bg-[#0b1329]/85 backdrop-blur-md border-b border-slate-800/70">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBackToProjects}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-3">
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-cyan-400 transition-colors"
              >
                <Github size={15} />
                GitHub
              </a>
            )}
            {project.links?.liveDemo && (
              <a
                href={project.links.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all"
              >
                Live Demo
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-5xl w-full mx-auto px-6 py-14 space-y-16">
        {/* Hero / Overview */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase">
              Case Study
            </span>
            {project.meta?.role && (
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {project.meta.role}
              </span>
            )}
            {project.meta?.timeline && (
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                {project.meta.timeline}
              </span>
            )}
            {project.meta?.status && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                {project.meta.status}
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {project.title}
          </h1>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 md:p-8">
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3">
              01. Project Overview
            </h2>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* 10. Prominent Action Links */}
          <div className="flex flex-wrap gap-4 pt-2">
            {project.links?.liveDemo && (
              <a
                href={project.links.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all"
              >
                Try Live Demo
                <ExternalLink size={16} />
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm border border-slate-700 text-white hover:border-cyan-400 hover:text-cyan-400 transition-colors"
              >
                <Github size={17} />
                View GitHub Repository
              </a>
            )}
          </div>
        </section>

        {/* 02. Problem Statement & 03. Why It Was Built */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-3">
              <Target size={16} />
              <span>02. Problem Statement</span>
            </div>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-3">
              <Lightbulb size={16} />
              <span>03. Why It Was Built</span>
            </div>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {project.whyBuilt}
            </p>
          </div>
        </section>

        {/* 04. System Architecture Diagram */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            <span className="text-cyan-400 font-mono pr-2">04.</span>
            System Architecture
          </h2>
          <ArchitectureDiagram stages={project.architecture} />
        </section>

        {/* 05. Technologies Used */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="text-cyan-400 font-mono">05.</span>
            Technologies Used
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.technologies.map((techGroup) => (
              <div
                key={techGroup.group}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3">
                  <Cpu size={15} />
                  <span>{techGroup.group}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {techGroup.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-[#0f172a] border border-slate-700/80 text-slate-200 rounded-lg text-xs font-semibold"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06. Individual Contribution & 07. Implementation Details */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-4">
              <UserCheck size={16} />
              <span>06. Individual Contribution</span>
            </div>
            <ul className="space-y-3">
              {project.individualContribution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-4">
              <Wrench size={16} />
              <span>07. Implementation Details</span>
            </div>
            <ul className="space-y-3">
              {project.implementationDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 08. Screenshots & Demo Media */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            <span className="text-cyan-400 font-mono pr-2">08.</span>
            Screenshots & Demo
          </h2>
          <ProjectMediaGallery media={project.media} projectTitle={project.title} />
        </section>

        {/* 09. Challenges & Solutions */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">
            <span className="text-cyan-400 font-mono pr-2">09.</span>
            Challenges & Solutions
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {project.challenges.map((entry, idx) => (
              <div
                key={idx}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                    <AlertTriangle size={15} />
                    <span>Challenge</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {entry.challenge}
                  </p>
                </div>
                <div className="md:border-l md:border-slate-800 md:pl-6">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
                    <CheckCircle2 size={15} />
                    <span>Solution</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {entry.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
