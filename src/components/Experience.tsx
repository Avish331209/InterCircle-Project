import {Briefcase, Calendar} from 'lucide-react';
import {experiences} from '../data';
import {Reveal} from './Reveal';
import {SectionHeading} from './SectionHeading';

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#080D1A] border-t border-slate-800/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Experience & Internships"
            title="Hands-on industry and engineering exposure."
            description="Internships where I applied web engineering, database integration, and machine learning concepts to real deliverables."
          />
        </Reveal>

        <div className="mt-12 relative">
          {/* Subtle vertical timeline line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[22px] top-3 bottom-3 w-px bg-slate-800"
          />

          <div className="space-y-6">
            {experiences.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80}>
                <div className="relative md:pl-14">
                  {/* Timeline node */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex items-center justify-center absolute left-[13px] top-7 w-[19px] h-[19px] rounded-full bg-[#080D1A] border border-cyan-400/70"
                  >
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>

                  <article className="rounded-2xl border border-slate-800/90 bg-[#0C1322] hover:border-slate-700 transition-colors duration-200 p-6 sm:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400 mb-1.5">
                          <span className="inline-flex items-center gap-1.5 text-cyan-300 font-medium">
                            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                            {item.organization}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span>{item.type}</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-slate-100">
                          {item.role}
                        </h3>
                      </div>

                      <div className="inline-flex items-center gap-2 text-xs font-mono tabular-nums text-slate-400 shrink-0 lg:pt-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <p className="text-[15px] text-slate-300 leading-relaxed max-w-3xl">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-slate-400">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1 h-1 rounded-full bg-cyan-400/80 shrink-0"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-slate-800/75 text-xs text-slate-400">
                      {item.technologies.join('  ·  ')}
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
