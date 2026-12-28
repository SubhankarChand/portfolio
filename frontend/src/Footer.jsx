import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin } from 'lucide-react';

function Footer() {
  return (
    <footer className="relative border-t bg-[#0f172a] border-slate-800 text-slate-300">
      <div className="mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-8">
        <div className="flex justify-center -z-40">
          <div className="absolute top-0 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()}{' '}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/subhankarchand/"
              className="text-cyan-400 hover:underline font-medium"
            >
              Subhankar Chand
            </a>{' '}
            · AI Engineer
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
            <Link to="/about" className="text-slate-400 hover:text-cyan-400 transition-colors">
              About
            </Link>
            <Link to="/works" className="text-slate-400 hover:text-cyan-400 transition-colors">
              Live Works
            </Link>
            <Link to="/start-project" className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
              Start a Project
            </Link>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/SubhankarChand"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/subhankarchand/"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
