'use client';

import Link from 'next/link';
import {ArrowLeft, Globe, Mail, MapPin, Printer} from 'lucide-react';
import {
  CAREER_TIMELINE,
  EDUCATION_RECORDS,
  PORTFOLIO_PROJECTS,
  RESUME_SKILLS,
} from '@/lib/portfolio-data';

export default function ResumeDocument() {
  return (
    <main className="max-w-[960px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-2.5 text-sm font-semibold hover:bg-sienna transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <article className="rounded-3xl bg-white border border-linewarm p-7 sm:p-12 shadow-xs">
        {/* Resume Header */}
        <header className="pb-8 border-b border-linewarm flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-serif italic text-base text-sienna">Curriculum Vitae</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink mt-1">
              Sameer Sagvekar
            </h1>
            <p className="text-sm sm:text-base text-ink-muted mt-2 max-w-xl">
              Software developer in Mumbai. Understanding the world, building clean and thoughtful
              products through the parts.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-xs sm:text-sm text-ink-muted shrink-0">
            <a
              href="mailto:sagvekarsameer2025@gmail.com"
              className="flex items-center gap-2 text-ink hover:text-sienna transition-colors"
            >
              <Mail className="w-4 h-4 text-sienna" aria-hidden="true" />
              <span>sagvekarsameer2025@gmail.com</span>
            </a>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-sienna" aria-hidden="true" />
              <span>samir.cc</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sienna" aria-hidden="true" />
              <span>Mumbai, India</span>
            </div>
          </div>
        </header>

        {/* Experience */}
        <section className="py-8 border-b border-linewarm">
          <h2 className="text-xs font-semibold tracking-wide text-sienna mb-5">
            Experience &amp; Leadership
          </h2>
          <div className="flex flex-col gap-6">
            {CAREER_TIMELINE.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-3 text-xs font-semibold text-ink-muted tabular-nums">
                  {item.period}
                </div>
                <div className="sm:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-ink">{item.role}</h3>
                    <span className="text-sm font-medium text-sage">{item.organization}</span>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="py-8 border-b border-linewarm">
          <h2 className="text-xs font-semibold tracking-wide text-sienna mb-5">
            Selected Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PORTFOLIO_PROJECTS.map((project) => (
              <div key={project.id} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-medium text-ink">
                    {project.title}
                  </h3>
                  <span className="text-xs font-semibold text-ink-muted tabular-nums">
                    {project.subtitle} · {project.year}
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">{project.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Skills */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-12 gap-8">
          <section className="sm:col-span-6">
            <h2 className="text-xs font-semibold tracking-wide text-sienna mb-4">Education</h2>
            <div className="flex flex-col gap-5">
              {EDUCATION_RECORDS.map((edu) => (
                <div key={edu.degree}>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-ink-muted tabular-nums">
                    <span>{edu.period}</span>
                    <span className="text-sage">{edu.score}</span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-ink mt-1">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-ink-muted">{edu.institution}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="sm:col-span-6">
            <h2 className="text-xs font-semibold tracking-wide text-sienna mb-4">
              Capabilities &amp; Stack
            </h2>
            <div className="flex flex-col gap-4">
              {RESUME_SKILLS.map((group) => (
                <div key={group.group}>
                  <h3 className="text-xs font-semibold text-ink">{group.group}</h3>
                  <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
