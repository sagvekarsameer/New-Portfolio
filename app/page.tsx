import PortfolioHeader from '@/components/PortfolioHeader';
import HeroSection from '@/components/HeroSection';
import SelectedWorkSection from '@/components/SelectedWorkSection';
import AboutSection from '@/components/AboutSection';
import JourneySection from '@/components/JourneySection';
import NotesSection from '@/components/NotesSection';
import ContactSection from '@/components/ContactSection';
import PortfolioFooter from '@/components/PortfolioFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip paper-wash">
      <PortfolioHeader activeRoute="home" />
      <main>
        <HeroSection />
        <SelectedWorkSection />
        <AboutSection />
        <JourneySection />
        <NotesSection />
        <ContactSection />
      </main>
      <PortfolioFooter />
    </div>
  );
}
