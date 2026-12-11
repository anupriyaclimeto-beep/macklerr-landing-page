import { Reveal } from './Reveal';
import { InquiryForm } from './InquiryForm';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-12 sm:py-16 md:py-20 border-t border-[#e4e4e7]/80"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <h2 className="text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.06] tracking-[-0.03em] font-extrabold text-[#0a0a0a] mb-3.5 sm:mb-4">
              Join the
              <span className="block font-serif italic font-normal text-[#16a34a]">
                waitlist.
              </span>
            </h2>

            <p className="text-[15px] sm:text-[16px] lg:text-[16.5px] leading-[1.6] text-[#27272a] max-w-[420px]">
              Tell us a little about what you&apos;re working on. A real person
              from the maklerr team will get back to you.
            </p>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="bg-white rounded-xl sm:rounded-2xl border border-[#e4e4e7] shadow-[0_18px_50px_-18px_rgba(10,10,10,0.08)] p-4 sm:p-7 md:p-8">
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
