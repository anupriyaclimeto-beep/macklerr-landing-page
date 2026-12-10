import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const homeEl = document.getElementById('home');
      if (homeEl) {
        const rect = homeEl.getBoundingClientRect();
        // Show once the user scrolls past most of the home/banner section
        setVisible(rect.bottom <= window.innerHeight * 0.45 || window.scrollY > 360);
      } else {
        setVisible(window.scrollY > 360);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0a0a0a] hover:bg-[#1a1a1a] border border-[#22c55e]/60 text-[#22c55e] shadow-[0_10px_25px_rgba(10,10,10,0.28)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto hover:-translate-y-1'
          : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
      }`}
    >
      <ChevronUp className="w-5 h-5 stroke-[2.5]" />
    </button>
  );
}
