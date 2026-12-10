export function Footer({ onOpenContact }) {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-12 pb-9">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <a href="#home" aria-label="maklerr. Home" className="inline-flex items-center">
            <img
              src="/maklerr-logo-white.png"
              alt="maklerr."
              className="h-6 sm:h-7 w-auto object-contain select-none"
            />
          </a>

          <p className="text-[14px] leading-[1.6] text-white/80 max-w-[360px]">
            A cleaner way to move environmental compliance forward.
          </p>
        </div>

        {/* Bottom Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-white/65 md:pr-14">
          <div>© 2025 maklerr. All rights reserved.</div>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#home" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-white/25">|</span>
            <a href="#home" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <span className="text-white/25">|</span>
            <button
              type="button"
              onClick={onOpenContact}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Support
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
