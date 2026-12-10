import { GitMerge, Users, Workflow } from 'lucide-react';
import { Reveal } from './Reveal';

const features = [
  {
    icon: GitMerge,
    title: 'Capture without the chase',
    description:
      'Bring invoices, declarations, and compliance reports into one single workspace.',
  },
  {
    icon: Workflow,
    title: 'Make every step visible',
    description:
      'Know where each document is in progress with a real-time workflow you can trust.',
  },
  {
    icon: Users,
    title: 'Know what comes next',
    description:
      'Spot missing records and get a nudge ahead of your environmental reporting.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal>
          {/* Eyebrow */}
          <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#3c5047] mb-4 flex items-center gap-2">
            <span>// 01</span>
            <span className="text-[#256348]">•</span>
            <span>ABOUT MACKLERR</span>
          </div>

          {/* Top 2-column intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start pb-9 border-b border-[#d8e3da]">
            <div className="lg:col-span-6">
              <h2 className="text-[36px] sm:text-[42px] lg:text-[46px] leading-[1.1] tracking-[-0.025em] font-bold text-[#071b14]">
                The work behind compliance{' '}
                <span className="font-serif italic font-normal text-[#256348]">
                  shouldn&apos;t feel
                </span>{' '}
                complicated.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pl-6 pt-1">
              <p className="text-[15.5px] lg:text-[16.5px] leading-[1.6] text-[#243830] max-w-[520px]">
                Macklerr turns scattered documents and shifting requirements
                into a streamlined workflow — helping you stay compliant with
                ease and confidence in every decision.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom 3 feature columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#d8e3da] pt-1">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal
                key={feature.title}
                delay={index * 110}
                className={`py-6 md:py-7 group ${
                  index === 0
                    ? 'md:pr-8'
                    : index === 1
                      ? 'md:px-8'
                      : 'md:pl-8'
                }`}
              >
                <div className="w-9 h-9 rounded-md bg-[#dcebe0] group-hover:bg-[#0d382e] text-[#1d543c] group-hover:text-white flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-105">
                  <Icon className="w-[18px] h-[18px]" />
                </div>
                <h3 className="text-[17px] font-semibold text-[#071b14] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[#2a3e35] max-w-[360px]">
                  {feature.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
