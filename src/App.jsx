import { BackgroundMotion } from './components/BackgroundMotion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MissionSection } from './components/MissionSection';
import { UploadSection } from './components/UploadSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';

export default function App() {
  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#eff5ee] text-[#112a21] flex flex-col"
    >
      <BackgroundMotion />
      <Navbar />
      <main className="flex-1 relative z-10">
        <Hero />
        <AboutSection />
        <MissionSection />
        <UploadSection />
        <ContactSection />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <ScrollToTopButton />
    </div>
  );
}
