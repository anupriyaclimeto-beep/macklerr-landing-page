import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

const steps = [
  {
    num: '01',
    title: 'Collect',
    description: 'Bring every document into one focused workspace.',
    offsetClass: 'md:mt-0',
  },
  {
    num: '02',
    title: 'Understand',
    description: 'See what is missing, what changed, and what matters.',
    offsetClass: 'md:mt-16',
  },
  {
    num: '03',
    title: 'Move forward',
    description: 'Make confident decisions with a clear audit trail.',
    offsetClass: 'md:mt-32',
  },
];

export function UploadSection() {
  return (
    <section id="upload" className="relative overflow-hidden py-12 md:py-16">
      {/* Soft curved backdrop arc on the right */}
      <div
        className="pointer-events-none absolute right-[-6%] top-0 bottom-0 w-[64%] hidden md:block"
        aria-hidden="true"
      >
        <div className="w-full h-full rounded-tl-[420px] bg-gradient-to-br from-[#e6f0e5]/75 to-[#eff5ee]/10" />
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <Reveal>
          <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#3c5047] mb-4 flex items-center gap-2">
            <span>// 03</span>
            <span className="text-[#256348]">•</span>
            <span>UPLOAD</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center mb-12">
            <div className="lg:col-span-6">
              <h2 className="text-[38px] sm:text-[46px] lg:text-[52px] leading-[1.07] tracking-[-0.025em] font-bold text-[#071b14]">
                From file drop
                <span className="block">
                  to{' '}
                  <span className="font-serif italic font-normal text-[#256348]">
                    forward motion.
                  </span>
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <p className="text-[15.5px] lg:text-[16.5px] leading-[1.6] text-[#243830] max-w-[460px]">
                Macklerr extracts, validates, and organizes data from your
                documents, so you can focus on what matters most.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Stepped 01 -> 02 -> 03 Workflow */}
        <div className="relative pt-2">
          {/* Continuous horizontal guide line with smooth glowing flow beam */}
          <div
            className="hidden md:block absolute left-0 right-0 top-[26px] h-px bg-[#cfe0d3] overflow-hidden"
            aria-hidden="true"
          >
            <div className="w-40 h-full bg-gradient-to-r from-transparent via-[#256348] to-transparent animate-flow-beam" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 relative">
            {steps.map((step, index) => (
              <Reveal
                key={step.num}
                delay={index * 130}
                className={`${step.offsetClass} group`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-[#9fbea8] bg-[#eff5ee] text-[12px] font-bold text-[#256348] group-hover:bg-[#0d382e] group-hover:border-[#0d382e] group-hover:text-white transition-all duration-300 flex items-center justify-center shrink-0 relative z-10">
                    {step.num}
                  </div>

                  <div className="flex-1 pt-1.5">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <h3 className="text-[18px] font-semibold text-[#071b14] bg-[#eff5ee]/90 pr-3 relative z-10 group-hover:text-[#256348] transition-colors">
                        {step.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-[#256348] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <p className="text-[14.5px] leading-[1.55] text-[#2a3e35] max-w-[260px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
