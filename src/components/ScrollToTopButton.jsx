import { ChevronUp } from 'lucide-react';

export function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-[#f08762] hover:bg-[#e77851] text-white shadow-[0_8px_20px_rgba(240,135,98,0.4)] flex items-center justify-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(240,135,98,0.5)] active:scale-95 cursor-pointer"
    >
      <ChevronUp className="w-4 h-4 stroke-[2.5]" />
    </button>
  );
}
