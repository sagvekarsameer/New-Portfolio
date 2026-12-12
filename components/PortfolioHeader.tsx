'use client';

import Image from 'next/image';
import Link from 'next/link';
import {PORTFOLIO_ASSETS} from '@/lib/portfolio-data';

export default function PortfolioHeader({activeRoute = 'home'}: {activeRoute?: 'home' | 'resume'}) {
  const isHome = activeRoute === 'home';
  const isResume = activeRoute === 'resume';

  return (
    <header className="no-print max-w-[1140px] mx-auto px-4 sm:px-8 pt-5 sm:pt-6 pb-4 flex items-center justify-between gap-2 sm:gap-4">
      <Link
        href="/"
        className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sienna rounded-xl"
      >
        <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-linewarm bg-paper-warm shrink-0">
          <Image
            src={PORTFOLIO_ASSETS.personalPortrait}
            alt="Portrait of Sameer Sagvekar"
            fill
            sizes="40px"
            className="object-cover object-top"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-ink leading-tight group-hover:text-sienna transition-colors whitespace-nowrap">
            Sameer <span className="hidden sm:inline">Sagvekar</span>
          </span>
          <span className="hidden sm:inline text-xs text-sage font-medium whitespace-nowrap">
            Open to work • Mumbai
          </span>
        </div>
      </Link>

      <nav
        aria-label="Primary navigation"
        className="flex items-center gap-0.5 sm:gap-1 rounded-full bg-paper-pill p-1 sm:p-1.5 border border-linewarm"
      >
        <Link
          href="/#work"
          className={`rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 ${
            isHome
              ? 'bg-white font-semibold text-ink shadow-xs'
              : 'font-medium text-ink-muted hover:text-ink'
          }`}
        >
          Work
        </Link>
        <Link
          href="/#journey"
          className="rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0"
        >
          Journey
        </Link>
        <Link
          href="/resume"
          className={`rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 ${
            isResume
              ? 'bg-white font-semibold text-ink shadow-xs'
              : 'font-medium text-ink-muted hover:text-ink'
          }`}
        >
          Resume
        </Link>
        <Link
          href="/#contact"
          className="rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-sienna hover:bg-white/70 transition-colors whitespace-nowrap shrink-0"
        >
          Link up
        </Link>
      </nav>
    </header>
  );
}
