import { ChevronDown } from 'lucide-react';
import { MacklerrLogo } from './Logo';

export function Navbar() {
  return (
    <header className="w-full relative z-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 h-16 md:h-[72px] flex items-center justify-between">
        <a href="#top" aria-label="Macklerr Home">
          <MacklerrLogo />
        </a>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 bg-[#0d382e] hover:bg-[#144b3e] text-white text-[13.5px] font-medium px-5 py-2.5 rounded-md shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
          <span>Contact Us</span>
          <ChevronDown className="w-4 h-4 opacity-85" />
        </a>
      </div>
    </header>
  );
}
