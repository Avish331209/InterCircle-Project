import {useEffect, useState} from 'react';
import {Award, Calendar, ExternalLink, Eye, X} from 'lucide-react';
import {certifications, profile, type CertificationItem} from '../data';
import {Reveal} from './Reveal';
import {SectionHeading} from './SectionHeading';

function CertificatePlate({cert, compact = false}: {cert: CertificationItem; compact?: boolean}) {
  const [imgFailed, setImgFailed] = useState(false);

  const accentBorder =
    cert.accent === 'violet'
      ? 'border-indigo-400/30'
      : cert.accent === 'blue'
        ? 'border-blue-400/30'
        : 'border-cyan-400/30';

  const accentText =
    cert.accent === 'violet'
      ? 'text-indigo-300'
      : cert.accent === 'blue'
        ? 'text-sky-300'
        : 'text-cyan-300';

  if (cert.image && !imgFailed) {
    return (
      <img
        src={cert.image}
        alt={`${cert.title} certificate issued by ${cert.issuer}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div className="relative w-full h-full cert-pattern bg-[#090F1E] flex flex-col justify-between p-5 sm:p-6 overflow-hidden">
      {/* Subtle geometric certificate inner frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-3 rounded-lg border ${accentBorder}`}
      />

      <div className="relative flex items-center justify-between gap-2 text-[11px] text-slate-400">
        <span className={`font-medium tracking-[0.06em] uppercase ${accentText}`}>
          {cert.issuer}
        </span>
        {cert.credentialTier ? (
          <span className="text-slate-300/90 font-medium">{cert.credentialTier}</span>
        ) : null}
      </div>

      <div className="relative my-auto py-3">
        <p className="text-[11px] text-slate-400 mb-1">Certificate of Achievement</p>
        <h4
          className={`font-display font-semibold text-slate-100 leading-snug ${
            compact ? 'text-lg' : 'text-2xl sm:text-[26px]'
          }`}
        >
          {cert.title}
        </h4>
        <p className="mt-1.5 text-xs text-slate-400">
          Awarded to <span className="text-slate-200 font-medium">{profile.name}</span>
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-3 pt-2">
        <div className="text-[11px] font-mono tabular-nums text-slate-400">
          {cert.date}
        </div>
        <div className={`w-8 h-8 rounded-full border ${accentBorder} bg-slate-900/80 flex items-center justify-center ${accentText}`}>
          <Award className="w-4 h-4" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="bg-[#080D1A] border-t border-slate-800/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Certifications"
            title="Verified technical learning and credentials."
            description="Courses and certifications reinforcing Java engineering, problem solving, and foundational software development. Update dates and images in src/data/certifications.ts."
          />
        </Reveal>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 70}>
              <article className="group h-full flex flex-col rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0C1322] hover:border-cyan-400/35 transition-colors duration-200">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`View certificate details for ${cert.title}`}
                  className="aspect-[16/9] w-full overflow-hidden text-left border-b border-slate-800/80 cursor-pointer"
                >
                  <CertificatePlate cert={cert} compact />
                </button>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-2">
                    <span className="font-medium text-cyan-300/90">{cert.issuer}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    {cert.title}
                    {cert.credentialTier ? (
                      <span className="text-slate-400 font-normal"> · {cert.credentialTier}</span>
                    ) : null}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">
                    {cert.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-400 truncate">
                      {cert.focusTopics.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700/90 hover:border-cyan-400/60 bg-slate-900/60 text-xs font-medium text-slate-100 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Certificate
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04070D]/80 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0C1322] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-800">
              <div>
                <p className="text-xs font-medium text-cyan-300">{selectedCert.issuer}</p>
                <h3 id="cert-modal-title" className="font-display text-lg font-semibold text-slate-100">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-lg border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/60 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-800">
                <CertificatePlate cert={selectedCert} />
              </div>

              <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                {selectedCert.description}
              </p>

              <div className="mt-4 text-xs text-slate-400">
                Focus areas: {selectedCert.focusTopics.join(' · ')}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  Add your certificate image or verification URL in src/data/certifications.ts
                </p>
                <div className="flex items-center gap-3">
                  {selectedCert.credentialUrl ? (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-xs font-semibold text-[#060A13] transition-colors"
                    >
                      Verify
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-600 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
