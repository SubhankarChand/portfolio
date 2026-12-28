import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Rocket, CalendarClock, ArrowRight } from 'lucide-react';
import { liveWorksData } from '../data/liveWorksData';
import LiveWorkCard from '../components/works/LiveWorkCard';
import CollaborationServices from '../components/works/CollaborationServices';
import Footer from '../Footer';

/**
 * Dedicated /works page showcasing live published products, client work,
 * and freelance/collaboration options.
 */
const LiveWorks = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-300 font-sans selection:bg-cyan-500 selection:text-white relative overflow-x-hidden">
      {/* Subtle ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-violet-500/10 blur-[140px] rounded-full" />
      </div>

      {/* Sticky Top Header Bar */}
      <header className="sticky top-0 z-40 bg-[#0b1329]/85 backdrop-blur-md border-b border-slate-800/70">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/start-project?meeting=true"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border border-violet-500/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20 transition-colors"
            >
              <CalendarClock size={14} />
              Book a Call
            </Link>
            <Link
              to="/start-project"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white hover:opacity-95 transition-opacity shadow-md shadow-cyan-500/20"
            >
              Start a Project
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-grow max-w-6xl w-full mx-auto px-6 py-14 space-y-16">
        {/* Hero Banner */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#0b1329] to-slate-900/90 border border-slate-800 p-8 sm:p-10 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 mb-4">
            <Rocket size={14} />
            Shipped to Production
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Live Products &{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Client Work
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Real-world apps and websites I have architected, built, and deployed—available for you to install or visit live, and ready to inspire your next project.
          </p>
        </section>

        {/* Live Product & Client Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {liveWorksData.map((work) => (
            <LiveWorkCard key={work.id} work={work} />
          ))}
        </section>

        {/* Freelance & Collaboration Services */}
        <CollaborationServices />
      </main>

      <Footer />
    </div>
  );
};

export default LiveWorks;
