import Image from 'next/image';
import {ArrowDown} from 'lucide-react';
import {PORTFOLIO_ASSETS} from '@/lib/portfolio-data';

export default function HeroSection() {
  return (
    <section className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
      <div className="flex flex-col">
        <p className="font-serif italic text-xl sm:text-2xl text-sienna pl-2 sm:pl-10">
          Namaste! I am
        </p>

        <div className="w-full max-w-[780px] mx-auto my-2 sm:my-4">
          <div className="relative w-full aspect-[16/9]">
            <Image
              src={PORTFOLIO_ASSETS.wordmarkArt}
              alt="Hand-painted watercolor lettering spelling Sameer with a Mumbai cutting chai glass"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 780px"
              className="object-contain mix-blend-multiply brightness-105 contrast-105"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="self-end max-w-md pt-2 sm:pr-8">
          <h1 className="text-lg sm:text-xl font-medium text-ink leading-relaxed text-pretty">
            Software developer in Mumbai. Understanding the world, building clean and thoughtful products through the parts.
          </h1>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-12 sm:pt-16 border-b border-linewarm pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-ink-muted">
            <span className="text-sage font-semibold">Open to work</span>
            <span aria-hidden="true">·</span>
            <span>Mumbai</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">MCA ’26</span>
          </div>

          <a
            href="#work"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wide text-ink hover:text-sienna transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sienna rounded"
          >
            <span>Selected work</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
