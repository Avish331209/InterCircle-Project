import {useState} from 'react';
import {About} from './components/About';
import {Achievements} from './components/Achievements';
import {Certifications} from './components/Certifications';
import {Contact} from './components/Contact';
import {Experience} from './components/Experience';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {Projects} from './components/Projects';
import {ResumeModal} from './components/ResumeModal';
import {Skills} from './components/Skills';

const ribbonItems = [
  'Java Full Stack Development',
  'Spring Boot & Servlets',
  'MySQL & Relational Design',
  'Responsive Web Engineering',
  'Object-Oriented Architecture',
  'Problem Solving',
];

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#060A13] text-[#F1F5F9] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-400 focus:text-[#060A13] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="no-print flex-1">
        <Hero onOpenResume={() => setResumeOpen(true)} />

        {/* Subtle editorial marquee divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-slate-800/70 bg-[#080D1A]/70 py-3.5"
        >
          <div className="animate-marquee">
            {[...ribbonItems, ...ribbonItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex items-center text-xs tracking-[0.06em] text-slate-400 whitespace-nowrap"
              >
                <span className="px-6">{item}</span>
                <span className="text-cyan-400/70">·</span>
              </span>
            ))}
          </div>
        </div>

        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
