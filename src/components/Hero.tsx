import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import {profile} from '../data';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({onOpenResume}: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || profile.rotatingRoles.length <= 1) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const currentRole = profile.rotatingRoles[roleIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#060A13] bg-subtle-grid pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-ambient" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.12em] uppercase text-cyan-300/90 mb-5">
              <span>{profile.greeting}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="normal-case tracking-normal text-slate-300 font-normal">
                {profile.availability}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-tight text-slate-50 leading-[1.08]">
              {profile.name}
            </h1>

            <p className="mt-4 font-display text-xl sm:text-2xl lg:text-[26px] font-medium text-slate-200 leading-snug">
              {profile.title}
            </p>

            {/* Animated supporting role text */}
            <div className="mt-2 h-8 flex items-center text-[15px] sm:text-base font-medium text-cyan-300">
              <span key={currentRole} className="animate-role-in">
                {currentRole}
              </span>
            </div>

            <p className="mt-5 text-[15px] sm:text-base text-slate-400 leading-[1.7] max-w-xl">
              {profile.heroSummary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-[#060A13] font-semibold text-sm transition-colors duration-200 whitespace-nowrap"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-700/90 hover:border-cyan-400/60 bg-slate-900/50 text-slate-100 hover:text-cyan-200 font-medium text-sm transition-colors duration-200 whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-700/90 hover:border-cyan-400/60 bg-slate-900/50 text-slate-100 hover:text-cyan-200 font-medium text-sm transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </button>
              )}
            </div>

            {/* Social Links */}
            <div className="mt-9 pt-6 border-t border-slate-800/80 w-full max-w-md flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="w-10 h-10 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 inline-flex items-center justify-center transition-colors duration-200"
                >
                  <Github className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-10 h-10 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 inline-flex items-center justify-center transition-colors duration-200"
                >
                  <Linkedin className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={`mailto:${profile.social.email}`}
                  aria-label="Send email"
                  className="w-10 h-10 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 inline-flex items-center justify-center transition-colors duration-200"
                >
                  <Mail className="w-[18px] h-[18px]" />
                </a>
              </div>
              <span className="text-xs text-slate-400 font-mono tabular-nums">
                KIOT · B.E. CSE 2028
              </span>
            </div>
          </div>

          {/* Right Column: Framed Portrait with Subtle Engineering Accents */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[390px]">
              {/* Soft architectural back frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-cyan-400/18 via-blue-500/8 to-indigo-400/15 blur-2xl opacity-75"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -right-3 w-full h-full rounded-2xl border border-slate-700/45"
              />

              {/* Portrait Container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/70 bg-[#0C1322] aspect-[3/4] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                {!imageError ? (
                  <img
                    src={profile.profileImage}
                    alt={profile.profileImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#0C1322] to-[#080D1A] p-8 text-center">
                    <div className="w-20 h-20 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 flex items-center justify-center font-display text-3xl font-semibold text-cyan-300 mb-4">
                      AS
                    </div>
                    <p className="font-display text-lg font-medium text-slate-200">
                      {profile.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Replace profileImage in src/data/profile.ts
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060A13]/90 via-[#060A13]/35 to-transparent"
                />

                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-2 text-xs">
                  <div>
                    <p className="font-medium text-slate-100">Java Full Stack Focus</p>
                    <p className="text-slate-300/80 mt-0.5">Spring Boot · MySQL · Web</p>
                  </div>
                </div>
              </div>

              {/* Subtle floating engineering tokens */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2.5 glass-panel border border-slate-700/70 rounded-xl px-3.5 py-2.5 absolute -left-8 top-12 shadow-lg animate-float-slow"
              >
                <Code2 className="w-4 h-4 text-cyan-300 shrink-0" />
                <div className="leading-tight">
                  <p className="text-[12px] font-medium text-slate-100">Java &amp; OOP</p>
                  <p className="text-[11px] text-slate-400">Spring Boot · Streams</p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2.5 glass-panel border border-slate-700/70 rounded-xl px-3.5 py-2.5 absolute -right-6 bottom-16 shadow-lg animate-float-slow-alt"
              >
                <Database className="w-4 h-4 text-indigo-300 shrink-0" />
                <div className="leading-tight">
                  <p className="text-[12px] font-medium text-slate-100">Data Layer</p>
                  <p className="text-[11px] text-slate-400">MySQL · SQL · APIs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
