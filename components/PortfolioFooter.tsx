import Link from 'next/link';

export default function PortfolioFooter() {
  return (
    <footer className="no-print max-w-[1140px] mx-auto px-5 sm:px-8 py-8 border-t border-linewarm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
      <p>© 2026 Sameer Sagvekar · Understanding the world</p>
      <div className="flex flex-wrap items-center gap-6">
        <Link href="/#work" className="hover:text-ink transition-colors">
          Work
        </Link>
        <Link href="/#about" className="hover:text-ink transition-colors">
          About
        </Link>
        <Link href="/#journey" className="hover:text-ink transition-colors">
          Journey
        </Link>
        <Link href="/resume" className="hover:text-ink transition-colors">
          Resume
        </Link>
        <Link href="/#contact" className="hover:text-ink transition-colors">
          Contact
        </Link>
        <Link href="/inbox" className="hover:text-sienna transition-colors font-medium">
          Inbox
        </Link>
      </div>
    </footer>
  );
}
