import { useState } from 'react';
import { BackgroundMotion } from './components/BackgroundMotion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ContactSection } from './components/ContactSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/ScrollToTopButton';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#fafafa] text-[#0a0a0a] flex flex-col"
    >
      <BackgroundMotion />
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <main className="flex-1 relative z-10">
        <Hero />
        <ContactSection />
      </main>
      <div className="relative z-10">
        <Footer onOpenContact={() => setContactOpen(true)} />
      </div>
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
      <ScrollToTopButton />
    </div>
  );
}
