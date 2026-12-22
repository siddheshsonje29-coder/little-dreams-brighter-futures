import { useCallback, useState } from 'react';
import { ClosingCta } from './components/ClosingCta';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { MissionSection } from './components/MissionSection';
import { Navbar } from './components/Navbar';
import { StorySection } from './components/StorySection';
import { SupportSection } from './components/SupportSection';
import { VolunteerSection } from './components/VolunteerSection';

export default function App() {
  const [interestOverride, setInterestOverride] = useState<string | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleSelectMaterialSponsorship = useCallback(() => {
    setInterestOverride('Sponsor Learning Materials');
    const target = document.getElementById('volunteer');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOverrideApplied = useCallback(() => {
    setInterestOverride(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A2B3C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#163A5F] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <StorySection />
        <MissionSection />
        <ImpactSection />
        <SupportSection onSelectMaterialSponsorship={handleSelectMaterialSponsorship} />
        <VolunteerSection
          selectedInterestOverride={interestOverride}
          onOverrideApplied={handleOverrideApplied}
        />
        <GallerySection />
        <ClosingCta />
      </main>

      <Footer
        privacyOpen={privacyOpen}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onClosePrivacy={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
