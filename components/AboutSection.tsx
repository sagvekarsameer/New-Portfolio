import Image from 'next/image';
import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import {PORTFOLIO_ASSETS} from '@/lib/portfolio-data';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-[1140px] mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-linewarm"
    >
      <div className="rounded-3xl bg-paper-warm border border-linewarm p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-4">
          <div className="relative rounded-2xl overflow-hidden aspect-[3/4] border border-linewarm bg-paper">
            <Image
              src={PORTFOLIO_ASSETS.personalPortrait}
              alt="Portrait of Sameer Sagvekar"
              fill
              sizes="(max-width: 1024px) 100vw, 360px"
              className="object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs font-semibold tracking-wide text-sienna">About me</p>
            <span className="text-xs font-semibold text-sage">
              Based in Mumbai, India
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink leading-snug text-balance">
            I’m Sameer Sagvekar—a developer who cares deeply about how software{' '}
            <span className="italic text-sienna">feels</span> to use.
          </h2>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
            Currently completing my Master of Computer Applications at K J Somaiya Institute of
            Management and interning at Home Revise, I enjoy turning complex ideas into calm,
            approachable web products. Outside of shipping code, I’ve led creative teams at
            college festivals and spent plenty of hours sketching interfaces over chai.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-linewarm">
            <div>
              <p className="text-xs font-semibold tracking-wide text-ink-muted">Current role</p>
              <p className="text-sm font-semibold text-ink mt-1">Software &amp; IoT Intern</p>
              <p className="text-xs text-sage mt-0.5">Home Revise</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-ink-muted">Focus</p>
              <p className="text-sm font-semibold text-ink mt-1">Clean Web Products</p>
              <p className="text-xs text-ink-muted mt-0.5">Human-friendly UI</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-ink-muted">Availability</p>
              <p className="text-sm font-semibold text-ink mt-1">Open to roles</p>
              <p className="text-xs text-sienna mt-0.5">Full-time &amp; freelance</p>
            </div>
          </div>

          <div className="pt-1">
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-2.5 text-sm font-semibold hover:bg-sienna transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sienna"
            >
              <span>View full resume</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
