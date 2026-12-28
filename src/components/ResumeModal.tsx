import {useEffect} from 'react';
import {Printer, X} from 'lucide-react';
import {
  achievements,
  certifications,
  experiences,
  profile,
  projects,
  skillCategories,
} from '../data';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({open, onClose}: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04070D]/82 backdrop-blur-sm print:static print:block print:p-0 print:bg-white print:backdrop-blur-none"
      onClick={onClose}
    >
      <div
        className="print-only-resume relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0C1322] shadow-2xl print:max-h-none print:overflow-visible"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#0C1322]/95 backdrop-blur-md border-b border-slate-800">
          <div>
            <h3 id="resume-modal-title" className="font-display text-base font-semibold text-slate-100">
              Resume Preview
            </h3>
            <p className="text-xs text-slate-400">
              Generated from src/data — add a PDF path in profile.ts to link a file directly.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-xs font-semibold text-[#060A13] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-lg border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/60 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-10 bg-white text-slate-900 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              {profile.name}
            </h2>
            <p className="text-sm font-medium text-slate-700 mt-0.5">
              {profile.title} · {profile.rotatingRoles[0]}
            </p>
            <p className="text-xs text-slate-600 mt-2">
              {profile.social.email} · {profile.social.github} · {profile.social.linkedin}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Education
            </h4>
            {profile.education.map((edu) => (
              <div key={edu.degree} className="text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold text-slate-900">{edu.degree}</span>
                  <span className="text-xs text-slate-600 font-mono tabular-nums">
                    {edu.period}
                  </span>
                </div>
                <p className="text-slate-700">{edu.institution}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Technical Skills
            </h4>
            <div className="space-y-1 text-xs text-slate-700">
              {skillCategories.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold text-slate-900">{cat.title}: </span>
                  {cat.skills.map((s) => s.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Experience &amp; Internships
            </h4>
            <div className="space-y-3 text-xs">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold text-slate-900">
                      {exp.role} — {exp.organization}
                    </span>
                    <span className="text-slate-600 font-mono tabular-nums shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-slate-700 mt-0.5 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Selected Projects
            </h4>
            <div className="space-y-2.5 text-xs">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <p className="font-semibold text-slate-900">
                    {proj.title}{' '}
                    <span className="font-normal text-slate-600">
                      ({proj.technologies.join(', ')})
                    </span>
                  </p>
                  <p className="text-slate-700 mt-0.5">{proj.shortDescription}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Certifications
              </h4>
              <ul className="space-y-1 text-xs text-slate-700">
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-medium text-slate-900">{cert.issuer}:</span>{' '}
                    {cert.title}
                    {cert.credentialTier ? ` (${cert.credentialTier})` : ''}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Achievements &amp; Leadership
              </h4>
              <ul className="space-y-1 text-xs text-slate-700">
                {achievements.map((ach) => (
                  <li key={ach.id}>
                    <span className="font-medium text-slate-900">{ach.distinction}</span> —{' '}
                    {ach.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
