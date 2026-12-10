import { ArrowUp, Globe, Linkedin, Youtube } from 'lucide-react';
import { MacklerrLogo } from './Logo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b362c] text-white pt-10 pb-8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <MacklerrLogo light />

          <p className="text-[14px] leading-[1.6] text-white/90 max-w-[320px]">
            A cleaner way to manage environmental compliance forward.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[13.5px] text-white/90 hover:text-white transition-colors self-start md:self-auto cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-white/75">
          <div>© 2025 Macklerr. All rights reserved.</div>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#top" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-white/35">|</span>
            <a href="#top" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <span className="text-white/35">|</span>
            <a href="#contact" className="hover:text-white transition-colors">
              Support
            </a>

            <div className="flex items-center gap-3 ml-2 text-white/85">
              <a
                href="#top"
                aria-label="LinkedIn"
                className="hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#top"
                aria-label="YouTube"
                className="hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#top"
                aria-label="Website"
                className="hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
