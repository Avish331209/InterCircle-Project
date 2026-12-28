import {skillCategories} from '../data';
import {Reveal} from './Reveal';
import {SectionHeading} from './SectionHeading';
import {TechIcon} from './TechIcon';

export function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#060A13] border-t border-slate-800/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Technical Skills"
            title="Tools and technologies I build with."
            description="Organized by engineering layer—focused on core Java backend foundations, relational databases, and modern web fundamentals."
          />
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 60}
              className={idx === skillCategories.length - 1 ? 'md:col-span-2 xl:col-span-2' : ''}
            >
              <article className="h-full rounded-2xl border border-slate-800/90 bg-[#0C1322] hover:border-cyan-400/35 transition-colors duration-200 p-6 sm:p-7 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    {category.title}
                  </h3>
                  <span className="font-mono tabular-nums text-xs text-slate-500">
                    {String(category.skills.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {category.summary}
                </p>

                <div
                  className={`grid gap-3 mt-auto ${
                    idx === skillCategories.length - 1
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1'
                  }`}
                >
                  {category.skills.map((skill) => (
                    <div
                      key={`${category.id}-${skill.name}`}
                      className="group flex items-center gap-3.5 rounded-xl bg-[#080D1A]/85 hover:bg-slate-800/55 border border-slate-800/70 hover:border-cyan-400/40 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0C1322] border border-slate-800 flex items-center justify-center text-cyan-300 group-hover:text-cyan-200 shrink-0 transition-colors">
                        <TechIcon icon={skill.icon} className="w-[18px] h-[18px]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-100 truncate">
                          {skill.name}
                        </p>
                        {skill.note ? (
                          <p className="text-xs text-slate-400 truncate mt-0.5">
                            {skill.note}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
