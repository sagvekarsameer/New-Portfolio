import {Coffee} from 'lucide-react';
import {CAREER_TIMELINE, EDUCATION_RECORDS} from '@/lib/portfolio-data';

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="max-w-[1140px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-linewarm"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Career Timeline (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-7">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sienna">Career timeline</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Where I’ve contributed
            </h2>
          </div>

          <div className="divide-y divide-linewarm border-y border-linewarm">
            {CAREER_TIMELINE.map((milestone) => (
              <div
                key={milestone.index}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-4 flex items-baseline gap-2.5">
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      milestone.current ? 'text-sienna' : 'text-ink-muted'
                    }`}
                  >
                    {milestone.index}
                  </span>
                  <span className="text-xs text-linewarm" aria-hidden="true">
                    ·
                  </span>
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      milestone.current ? 'text-sienna' : 'text-ink-muted'
                    }`}
                  >
                    {milestone.period}
                  </span>
                </div>

                <div className="sm:col-span-8 flex flex-col gap-1">
                  <h3 className="text-lg font-semibold text-ink">{milestone.role}</h3>
                  <p
                    className={`text-sm font-medium ${
                      milestone.current ? 'text-sage' : 'text-ink'
                    }`}
                  >
                    {milestone.organization}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed pt-1">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Background (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-7">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sienna">
              Academic background
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
              Education
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {EDUCATION_RECORDS.map((edu) => (
              <div
                key={edu.degree}
                className={`rounded-2xl border border-linewarm p-6 flex flex-col gap-3 ${
                  edu.highlight ? 'bg-sage-wash' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold tabular-nums">
                  <span className={edu.highlight ? 'text-sage' : 'text-ink-muted'}>
                    {edu.period}
                  </span>
                  <span className={edu.highlight ? 'text-sage' : 'text-ink'}>
                    {edu.score}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-ink">{edu.degree}</h3>
                <p className="text-sm text-ink-muted">{edu.institution}</p>
              </div>
            ))}

            <div className="rounded-2xl bg-paper-warm border border-linewarm p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-paper border border-linewarm flex items-center justify-center shrink-0 text-sienna">
                <Coffee className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="flex-1 font-serif italic text-sm sm:text-base text-ink leading-relaxed text-justify">
                “Learning by building real things for real people.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
