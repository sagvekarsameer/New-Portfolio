'use client';

import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronDown} from 'lucide-react';
import {MARGINALIA_NOTES} from '@/lib/portfolio-data';

export default function NotesSection() {
  const [openId, setOpenId] = useState<string>(MARGINALIA_NOTES[0].id);

  return (
    <section
      id="notes"
      className="max-w-[1140px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-linewarm"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-wide text-sienna">Writing &amp; notes</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
            Things I’m thinking about
          </h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Short, honest reflections on clarity, restraint, and making software feel
            approachable.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col divide-y divide-linewarm border-y border-linewarm">
          {MARGINALIA_NOTES.map((note) => {
            const isOpen = openId === note.id;
            return (
              <div key={note.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`note-panel-${note.id}`}
                  onClick={() => setOpenId(isOpen ? '' : note.id)}
                  className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sienna rounded"
                >
                  <span className="font-serif text-xl sm:text-2xl font-medium text-ink group-hover:text-sienna transition-colors duration-150">
                    {note.title}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-ink-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sienna' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`note-panel-${note.id}`}
                      initial={{opacity: 0, y: -4}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -4}}
                      transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                    >
                      <p className="text-sm sm:text-base text-ink-muted leading-relaxed pt-3 pr-8">
                        {note.body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
