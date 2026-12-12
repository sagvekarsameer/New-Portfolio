'use client';

import {useEffect, useState} from 'react';
import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, ArrowRight, ArrowUpRight, X} from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '@/lib/portfolio-data';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Product', 'Web', 'Utility'];

function getShelfSpanClass(count: number, index: number): string {
  if (count === 1) return 'md:col-span-6';
  if (count === 2 || count === 4) return 'md:col-span-3';
  const remainder = count % 3;
  const fullRowsCount = remainder === 0 ? count : count - (remainder === 1 ? 4 : 2);
  return index < fullRowsCount ? 'md:col-span-2' : 'md:col-span-3';
}

export default function SelectedWorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured);
  const shelfProjects = PORTFOLIO_PROJECTS.filter((p) => !p.featured);

  const filteredAllProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const activeIndex = activeProject
    ? PORTFOLIO_PROJECTS.findIndex((p) => p.id === activeProject.id)
    : -1;

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      } else if (event.key === 'ArrowRight') {
        setActiveProject(
          PORTFOLIO_PROJECTS[(activeIndex + 1) % PORTFOLIO_PROJECTS.length]
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveProject(
          PORTFOLIO_PROJECTS[
            (activeIndex - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length
          ]
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, activeIndex]);

  return (
    <section id="work" className="max-w-[1140px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
      {/* Section Header + Interactive Filter Controls */}
      <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-14">
        <div>
          <p className="text-xs font-semibold tracking-wide text-sienna">Selected work</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
            Crafted products &amp; client stories
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter portfolio projects"
          className="flex items-center gap-1 rounded-full bg-paper-pill p-1 border border-linewarm"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = selectedCategory === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(option)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {selectedCategory === 'All' ? (
        <div className="flex flex-col gap-16 sm:gap-20">
          {/* Flagship Alternating Editorial Stories */}
          {featuredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const frameBg =
              project.accent === 'sienna' ? 'bg-sienna-soft/70' : 'bg-sage-wash';
            const indexColor =
              project.accent === 'sienna' ? 'text-sienna' : 'text-sage';

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'order-1 lg:order-2' : ''
                  } rounded-3xl ${frameBg} border border-linewarm p-4 sm:p-6`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Open ${project.title} case study`}
                    className="group relative block w-full rounded-2xl overflow-hidden aspect-[16/10] bg-paper text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sienna"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'order-2 lg:order-1' : ''
                  } flex flex-col gap-4`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-semibold ${indexColor} tabular-nums`}>
                      {project.index}
                    </span>
                    <span className="h-px w-8 bg-linewarm" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-wide text-ink-muted tabular-nums">
                      {project.subtitle} · {project.year}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink pt-1">
                    {project.highlights.map((item, i) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        {i > 0 && (
                          <span className="text-ink-muted" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sienna hover:text-ink transition-colors duration-150 cursor-pointer"
                    >
                      <span>Read project notes</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Adaptive Project Shelf (2-up balanced diptych) */}
          <div id="project-shelf" className="grid grid-cols-1 md:grid-cols-6 gap-8 sm:gap-10 pt-2">
            {shelfProjects.map((project, idx) => {
              const labelColor =
                project.accent === 'sienna' ? 'text-sienna' : 'text-sage';
              return (
                <article
                  key={project.id}
                  data-project-card
                  className={`${getShelfSpanClass(
                    shelfProjects.length,
                    idx
                  )} rounded-3xl bg-white border border-linewarm p-5 sm:p-6 flex flex-col gap-5`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Open ${project.title} case study`}
                    className="group relative block w-full rounded-2xl overflow-hidden aspect-[16/10] bg-paper-warm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sienna"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 520px"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-semibold tracking-wide ${labelColor} tabular-nums`}>
                        {project.index} · {project.subtitle}
                      </span>
                      <span className="text-xs font-semibold text-ink-muted tabular-nums">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sienna hover:text-ink transition-colors duration-150 cursor-pointer"
                      >
                        <span>Read project notes</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8 sm:gap-10">
          {filteredAllProjects.map((project, idx) => {
            const labelColor =
              project.accent === 'sienna' ? 'text-sienna' : 'text-sage';
            return (
              <article
                key={project.id}
                className={`${getShelfSpanClass(
                  filteredAllProjects.length,
                  idx
                )} rounded-3xl bg-white border border-linewarm p-5 sm:p-6 flex flex-col gap-5`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open ${project.title} case study`}
                  className="group relative block w-full rounded-2xl overflow-hidden aspect-[16/10] bg-paper-warm cursor-pointer"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold tracking-wide ${labelColor} tabular-nums`}>
                      {project.index} · {project.subtitle}
                    </span>
                    <span className="text-xs font-semibold text-ink-muted tabular-nums">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sienna hover:text-ink transition-colors duration-150 cursor-pointer"
                    >
                      <span>Read project notes</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{opacity: 0, y: 12, scale: 0.98}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 8, scale: 0.98}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-paper border border-linewarm p-5 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-linewarm">
                <div>
                  <p className="text-xs font-semibold text-sienna tabular-nums">
                    {activeProject.index} · {activeProject.subtitle} · {activeProject.year}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-medium text-ink mt-1"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project notes"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-linewarm bg-paper-warm text-ink hover:border-sienna hover:text-sienna transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-linewarm bg-paper-warm my-6">
                <Image
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-xs font-semibold text-ink-muted">Role</p>
                  <p className="font-medium text-ink mt-1">{activeProject.caseStudy.role}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-muted">Context</p>
                  <p className="text-ink-muted mt-1 leading-relaxed">
                    {activeProject.caseStudy.context}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-muted">The Challenge</p>
                  <p className="text-ink-muted mt-1 leading-relaxed">
                    {activeProject.caseStudy.challenge}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-muted">Approach &amp; Outcome</p>
                  <p className="text-ink-muted mt-1 leading-relaxed">
                    {activeProject.caseStudy.approach} {activeProject.caseStudy.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-linewarm flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                  <span className="font-semibold text-ink">Built with:</span>
                  {activeProject.caseStudy.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveProject(
                        PORTFOLIO_PROJECTS[
                          (activeIndex - 1 + PORTFOLIO_PROJECTS.length) %
                            PORTFOLIO_PROJECTS.length
                        ]
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-linewarm bg-paper-warm px-3.5 py-2 text-xs font-semibold text-ink hover:border-sienna transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveProject(
                        PORTFOLIO_PROJECTS[(activeIndex + 1) % PORTFOLIO_PROJECTS.length]
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-linewarm bg-paper-warm px-3.5 py-2 text-xs font-semibold text-ink hover:border-sienna transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
