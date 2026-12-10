import { Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-10 pb-16 sm:pt-12 sm:pb-9">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-white/15">
          <a href="#home" aria-label="maklerr. Home" className="inline-flex items-center self-start">
            <img
              src="/maklerr-logo-white.png"
              alt="maklerr."
              className="h-6 sm:h-7 w-auto object-contain select-none"
            />
          </a>

          <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-white/80 max-w-[360px]">
            A cleaner way to move environmental compliance forward.
          </p>
        </div>

        {/* Bottom Row */}
        <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 text-[12.5px] text-white/75 md:pr-14">
          <div>© 2026 maklerr. All rights reserved.</div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="mailto:info@maklerr.com"
              className="inline-flex items-center gap-1.5 hover:text-[#22c55e] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#22c55e]" />
              <span>info@maklerr.com</span>
            </a>
            <span className="text-white/25">|</span>
            <a
              href="tel:+919039946410"
              className="inline-flex items-center gap-1.5 hover:text-[#22c55e] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#22c55e]" />
              <span>+91-9039946410</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
