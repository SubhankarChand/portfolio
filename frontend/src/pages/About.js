import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Bot,
  Server,
  Database,
  Compass,
  Sparkles,
} from 'lucide-react';
import { aboutData } from '../data/aboutData';
import Footer from '../Footer';

const WORK_AREA_ICONS = {
  brain: Brain,
  bot: Bot,
  server: Server,
  database: Database,
};

/**
 * Dedicated /about page presenting professional background,
 * core work areas, engineering approach, and current exploration topics.
 */
const About = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goToSection = (sectionId) => {
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 bg-[#0b1329]/85 backdrop-blur-md border-b border-slate-800/70">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goToSection('projects')}
              className="px-4 py-1.5 rounded-full text-xs font-semibold border border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-cyan-400 transition-colors"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => goToSection('contact')}
              className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all"
            >
              Let's Connect
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-5xl w-full mx-auto px-6 py-14 space-y-16">
        {/* Section A — Professional Introduction */}
        <section className="space-y-6">
          <span className="inline-block px-3 py-1 text-xs font-mono font-medium tracking-wider text-cyan-400 uppercase bg-cyan-500/10 rounded-full border border-cyan-500/20">
            {aboutData.intro.badge}
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {aboutData.intro.headline}
          </h1>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            {aboutData.intro.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base md:text-lg text-slate-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Section B — What I Work On */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white">
            <span className="text-cyan-400 font-mono pr-2">01.</span>
            What I Work On
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aboutData.workAreas.map((area) => {
              const Icon = WORK_AREA_ICONS[area.iconKey] || Brain;
              return (
                <div
                  key={area.id}
                  className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 bg-cyan-500/10 rounded-lg text-cyan-400">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-white">{area.title}</h3>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section C — My Engineering Approach */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white">
            <span className="text-cyan-400 font-mono pr-2">02.</span>
            My Engineering Approach
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {aboutData.engineeringApproach.map((item) => (
              <div
                key={item.step}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-md mb-3">
                    {item.step}
                  </span>
                  <h3 className="text-sm font-bold text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section D — Currently Exploring */}
        <section className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="text-cyan-400 font-mono">03.</span>
              Currently Exploring
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
              <Compass size={14} className="text-cyan-400" />
              Continuously updated
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aboutData.currentlyExploring.map((item) => (
              <div
                key={item.topic}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-white mb-2">
                  <Sparkles size={15} className="text-cyan-400 shrink-0" />
                  <span>{item.topic}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              Want to see how I apply this in practice?
            </h3>
            <p className="text-sm text-slate-400">
              Explore my featured project case studies or reach out directly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => goToSection('projects')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all shrink-0"
          >
            Explore My Projects
            <ArrowRight size={16} />
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
