import { Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { InquiryForm } from './InquiryForm';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-16 md:py-20 border-t border-[#e4e4e7]/80"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <h2 className="text-[40px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[-0.03em] font-extrabold text-[#0a0a0a] mb-4">
              Join the
              <span className="block font-serif italic font-normal text-[#16a34a]">
                waitlist.
              </span>
            </h2>

            <p className="text-[15.5px] lg:text-[16.5px] leading-[1.6] text-[#27272a] max-w-[400px] mb-7">
              Tell us a little about what you&apos;re working on. A real person
              from the maklerr team will get back to you.
            </p>

            <a
              href="tel:+919039946410"
              className="inline-flex items-center gap-3.5 px-4 py-3 rounded-xl bg-white border border-[#e4e4e7] hover:border-[#22c55e] shadow-[0_10px_28px_-12px_rgba(10,10,10,0.1)] hover:shadow-[0_14px_32px_-12px_rgba(34,197,94,0.22)] transition-all duration-200 group"
            >
              <span className="w-10 h-10 rounded-lg bg-[#0a0a0a] text-[#22c55e] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="w-[18px] h-[18px]" />
              </span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525b]">
                  Call Us Directly
                </div>
                <div className="text-[16.5px] font-bold tracking-tight text-[#0a0a0a] group-hover:text-[#16a34a] transition-colors">
                  +91-9039946410
                </div>
              </div>
            </a>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#e4e4e7] shadow-[0_18px_50px_-18px_rgba(10,10,10,0.08)] p-6 sm:p-8">
              <InquiryForm
                idPrefix="waitlist"
                source="waitlist"
                submitLabel="Join Waitlist"
                successMessage="Thank you! You're on the waitlist."
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
