import {ArrowUp, Github, Linkedin, Mail} from 'lucide-react';
import {navItems, profile} from '../data';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="no-print bg-[#060A13] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-display text-xl font-semibold tracking-tight text-slate-100 hover:text-cyan-300 transition-colors"
            >
              {profile.name}
              <span className="text-cyan-400">.</span>
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              {profile.footerTagline}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-2.5 text-sm">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-slate-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © <span className="font-mono tabular-nums">{year}</span> {profile.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/50 inline-flex items-center justify-center transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/50 inline-flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.social.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-lg border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/50 inline-flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-800 text-xs font-medium text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
