import {useEffect, useState} from 'react';
import {ArrowUpRight, ExternalLink, Github, Layers, X} from 'lucide-react';
import {projectCategories, projects, type ProjectItem} from '../data';
import {Reveal} from './Reveal';
import {SectionHeading} from './SectionHeading';

function ProjectImage({project}: {project: ProjectItem}) {
  const [failed, setFailed] = useState(false);

  if (failed || !project.image) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0C1322] via-[#091426] to-[#121633] p-6 text-center">
        <Layers className="w-9 h-9 text-cyan-300/80 mb-3" aria-hidden="true" />
        <p className="font-display text-lg font-medium text-slate-200">{project.title}</p>
        <p className="text-xs text-slate-400 mt-1">{project.technologies.join(' · ')}</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="bg-[#060A13] border-t border-slate-800/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              index="04"
              eyebrow="Featured Projects"
              title="Selected software engineering work."
              description="Practical applications built across Java, Python APIs, relational databases, and web engineering. Easy to expand from src/data/projects.ts."
            />
          </Reveal>

          {/* Interactive category filter controls */}
          <Reveal delay={80}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0C1322] border border-slate-800/90"
            >
              {projectCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-cyan-400 text-[#060A13]'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid md:grid-cols-2 gap-7">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <article className="group h-full flex flex-col rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0C1322] hover:border-cyan-400/40 transition-colors duration-200">
                {/* Media Preview */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect details for ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#080D1A] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <ProjectImage project={project} />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0C1322]/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"
                  />
                  <span className="absolute bottom-3.5 right-4 inline-flex items-center gap-1 text-xs font-medium text-slate-100 bg-[#060A13]/75 backdrop-blur-sm border border-slate-700/70 rounded-lg px-2.5 py-1.5 opacity-90 group-hover:opacity-100 group-hover:border-cyan-400/60 transition-all">
                    Details
                    <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" />
                  </span>
                </button>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400 mb-2">
                    <span className="text-cyan-300/90 font-medium">{project.category}</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-100 group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-400 leading-relaxed flex-1">
                    {project.shortDescription}
                  </p>

                  {/* Clean unboxed technology metadata */}
                  <div className="mt-5 pt-4 border-t border-slate-800/80 text-xs font-mono text-slate-300/90 leading-relaxed">
                    {project.technologies.join('  ·  ')}
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700/90 hover:border-cyan-400/60 bg-slate-900/60 text-xs font-medium text-slate-100 hover:text-cyan-200 transition-colors whitespace-nowrap"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-xs font-semibold text-[#060A13] transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Case Notes
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04070D]/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0C1322] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080D1A]">
              <ProjectImage project={selectedProject} />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0C1322] via-transparent to-transparent"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#060A13]/80 border border-slate-700 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/60 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-xs text-slate-400 mb-2">
                <span className="text-cyan-300 font-medium">{selectedProject.category}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-slate-50"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-[15px] text-slate-300 leading-relaxed">
                {selectedProject.detailedDescription}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-slate-100 mb-3">
                  Key Capabilities
                </h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  {selectedProject.keyFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1 h-1 rounded-full bg-cyan-400 shrink-0"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80 text-xs font-mono text-slate-300">
                Stack: {selectedProject.technologies.join('  ·  ')}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-xs font-semibold text-[#060A13] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-700 hover:border-cyan-400/60 text-xs font-medium text-slate-100 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open Live Demo
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="ml-auto px-4 py-2.5 text-xs font-medium text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
