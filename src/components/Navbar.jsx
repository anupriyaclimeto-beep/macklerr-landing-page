export function Navbar({ onOpenContact }) {
  return (
    <header className="w-full relative z-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a href="#home" aria-label="maklerr. Home" className="inline-flex items-center shrink-0">
          <img
            src="/maklerr-logo-black.png"
            alt="maklerr."
            className="h-6 sm:h-8 w-auto object-contain select-none"
          />
        </a>

        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex items-center gap-2 bg-[#0a0a0a] hover:bg-[#1a1a1a] text-white text-[13px] sm:text-[13.5px] font-semibold px-4 py-2 sm:px-5 sm:py-2.5 rounded-md shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer shrink-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
          <span>Contact Us</span>
        </button>
      </div>
    </header>
  );
}
