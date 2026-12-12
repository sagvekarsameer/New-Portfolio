import type {Metadata} from 'next';
import PortfolioHeader from '@/components/PortfolioHeader';
import PortfolioFooter from '@/components/PortfolioFooter';
import ResumeDocument from '@/components/ResumeDocument';

export const metadata: Metadata = {
  title: 'Resume — Sameer Sagvekar',
  description:
    'Curriculum Vitae of Sameer Sagvekar — Software & IoT Developer Intern at Home Revise and MCA candidate at K J Somaiya Institute of Management, Mumbai.',
};

export default function ResumePage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip paper-wash">
      <PortfolioHeader activeRoute="resume" />
      <ResumeDocument />
      <PortfolioFooter />
    </div>
  );
}
