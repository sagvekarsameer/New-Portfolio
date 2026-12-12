import type {Metadata} from 'next';
import PortfolioHeader from '@/components/PortfolioHeader';
import PortfolioFooter from '@/components/PortfolioFooter';
import InboxDashboard from '@/components/InboxDashboard';

export const metadata: Metadata = {
  title: 'Inbox — Sameer Sagvekar',
  description: 'Private owner inbox for incoming portfolio inquiries and live notifications.',
};

export default function InboxPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip paper-wash">
      <PortfolioHeader activeRoute="home" />
      <InboxDashboard />
      <PortfolioFooter />
    </div>
  );
}
