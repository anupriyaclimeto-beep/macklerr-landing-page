import { useEffect } from 'react';
import { Phone, X } from 'lucide-react';
import { InquiryForm } from './InquiryForm';

export function ContactModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[620px] max-h-[94vh] overflow-y-auto rounded-xl sm:rounded-2xl bg-white border border-[#e4e4e7] shadow-[0_28px_80px_-15px_rgba(10,10,10,0.35)] p-4 sm:p-7 md:p-8 animate-fade-up"
      >
        <div className="flex items-start justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#52525b] mb-1">
              <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
              <span>maklerr.</span>
            </div>
            <h2
              id="contact-modal-title"
              className="text-[24px] sm:text-[32px] leading-tight tracking-[-0.025em] font-extrabold text-[#0a0a0a]"
            >
              Contact{' '}
              <span className="font-serif italic font-normal text-[#16a34a]">
                Us
              </span>
            </h2>
            <p className="text-[13px] sm:text-[14px] text-[#3f3f46] mt-1">
              Have a question about EPR compliance? Send us a message below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact form"
            className="w-9 h-9 rounded-lg border border-[#e4e4e7] bg-[#fafafa] hover:bg-[#0a0a0a] text-[#27272a] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <a
          href="tel:+919039946410"
          className="mb-4 sm:mb-5 flex items-center justify-between gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-[#fafafa] hover:bg-[#f0fdf4] border border-[#e4e4e7] hover:border-[#22c55e] transition-all duration-200 group"
        >
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0a0a0a] text-[#22c55e] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Phone className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525b]">
                Call Us Directly
              </div>
              <div className="text-[14.5px] sm:text-[15.5px] font-bold tracking-tight text-[#0a0a0a] group-hover:text-[#16a34a] transition-colors truncate">
                +91-9039946410
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] sm:text-[12px] font-semibold text-[#16a34a] shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            Call Now
          </span>
        </a>

        <InquiryForm
          idPrefix="modal"
          source="contact"
          submitLabel="Send Message"
          successMessage="Message sent. Our team will reach out shortly."
          autoFocusName
        />
      </div>
    </div>
  );
}
