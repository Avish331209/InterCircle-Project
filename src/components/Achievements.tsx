import {Award, Code2, Megaphone, Trophy, Users} from 'lucide-react';
import {achievements, type AchievementItem} from '../data';
import {Reveal} from './Reveal';
import {SectionHeading} from './SectionHeading';

function getAchievementIcon(icon: AchievementItem['icon']) {
  switch (icon) {
    case 'trophy':
      return <Trophy className="w-5 h-5 text-cyan-300" />;
    case 'award':
      return <Award className="w-5 h-5 text-sky-300" />;
    case 'code':
      return <Code2 className="w-5 h-5 text-indigo-300" />;
    case 'users':
      return <Users className="w-5 h-5 text-cyan-300" />;
    case 'megaphone':
      return <Megaphone className="w-5 h-5 text-indigo-300" />;
  }
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-[#060A13] border-t border-slate-800/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Achievements & Activities"
            title="Competitions, recognition, and campus leadership."
            description="Highlights from inter-collegiate technical contests, coding leagues, and student community initiatives."
          />
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 65}
              className={idx === 0 ? 'lg:col-span-2' : ''}
            >
              <article className="h-full rounded-2xl border border-slate-800/90 bg-[#0C1322] hover:border-cyan-400/35 hover:-translate-y-0.5 transition-all duration-200 p-6 sm:p-7 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#080D1A] border border-slate-800 flex items-center justify-center shrink-0">
                    {getAchievementIcon(item.icon)}
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-cyan-300">{item.distinction}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.category}</p>
                  </div>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-100 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{item.organization}</p>

                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
