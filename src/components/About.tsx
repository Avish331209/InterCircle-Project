import {Compass, Code2, GraduationCap} from 'lucide-react';
import {profile} from '../data';
import {Reveal} from './Reveal';
import {SectionHeading} from './SectionHeading';

function getHighlightIcon(icon: 'graduation' | 'code' | 'compass') {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="w-5 h-5 text-cyan-300" />;
    case 'code':
      return <Code2 className="w-5 h-5 text-indigo-300" />;
    case 'compass':
      return <Compass className="w-5 h-5 text-sky-300" />;
  }
}

export function About() {
  return (
    <section
      id="about"
      className="bg-[#080D1A] border-t border-slate-800/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About Me"
            title="Grounded in fundamentals, driven by practical software."
            description="A closer look at my academic foundation, technical direction, and how I approach engineering problems."
          />
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Biography & Interests */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-[15px] sm:text-base text-slate-300 leading-[1.75]">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-800/80 grid sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-100 mb-3">
                  Career Interests
                </h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  {profile.careerInterests.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-cyan-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-100 mb-3">
                  Technical Focus
                </h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  {profile.technicalInterests.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-800/80">
              <p className="text-sm text-slate-400 leading-relaxed">
                <span className="font-semibold text-slate-200">Approach to learning: </span>
                {profile.approachSummary}
              </p>
            </div>
          </Reveal>

          {/* Right: Education Timeline Card */}
          <Reveal delay={90} className="lg:col-span-5">
            {profile.education.map((edu) => (
              <article
                key={edu.degree}
                className="rounded-2xl border border-slate-800/90 bg-[#0C1322] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4 text-xs text-slate-400 mb-4">
                  <span className="font-medium text-cyan-300">Education</span>
                  <span className="font-mono tabular-nums">{edu.period}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-slate-100 leading-snug">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-slate-300">
                  {edu.institution}
                </p>
                <p className="mt-1 text-xs text-slate-400 font-mono tabular-nums">
                  Expected Graduation · {edu.graduationYear}
                </p>

                <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                  {edu.description}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-800/80">
                  <p className="text-xs font-medium text-slate-300 mb-2.5">
                    Key Coursework
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {edu.focusAreas.join('  ·  ')}
                  </p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>

        {/* Three Information Highlight Cards */}
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {profile.highlights.map((card, idx) => (
            <Reveal key={card.id} delay={idx * 70}>
              <article className="h-full rounded-2xl border border-slate-800/80 bg-[#0C1322]/75 hover:border-slate-700 hover:bg-[#0C1322] transition-all duration-200 p-6">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                  {getHighlightIcon(card.icon)}
                </div>
                <p className="text-xs text-slate-400 mb-1">{card.subtitle}</p>
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                  {card.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
