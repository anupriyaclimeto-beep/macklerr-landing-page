import { Reveal } from './Reveal';

export function MissionSection() {
  return (
    <section className="relative overflow-hidden py-12 md:py-16">
      {/* Subtle organic curved background shape on the right matching screenshot */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M420 520 C 660 440, 820 180, 1440 40 L 1440 520 Z"
            fill="#e2ede0"
            fillOpacity="0.8"
          />
        </svg>
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Text Column */}
          <Reveal className="lg:col-span-6">
            <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#3c5047] mb-4 flex items-center gap-2">
              <span>// 02</span>
              <span className="text-[#256348]">•</span>
              <span>OUR MISSION</span>
            </div>

            <h2 className="text-[40px] sm:text-[48px] lg:text-[54px] leading-[1.05] tracking-[-0.025em] font-bold text-[#071b14] mb-5">
              Small Steps,
              <span className="block font-serif italic font-normal text-[#256348] text-[42px] sm:text-[50px] lg:text-[56px] mt-0.5">
                Big Change
              </span>
            </h2>

            <p className="text-[15.5px] lg:text-[16.5px] leading-[1.6] text-[#243830] max-w-[460px]">
              At Macklerr, we believe in a cleaner, greener tomorrow. Our
              mission is to empower businesses with smart compliance tools
              while supporting a sustainable planet.
            </p>
          </Reveal>

          {/* Right Mascot Column */}
          <Reveal
            delay={140}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative flex items-center justify-center w-full max-w-[480px]">
              {/* Handwritten note "Small steps Big change ♡" */}
              <div className="hidden sm:block absolute left-0 md:left-2 top-6 md:top-8 -rotate-12 text-center select-none pointer-events-none">
                <div className="font-hand text-[28px] md:text-[32px] leading-[1.05] text-[#172a22]">
                  Small steps
                  <br />
                  Big change
                </div>
                <svg
                  viewBox="0 0 24 22"
                  className="w-5 h-5 mx-auto mt-1 text-[#172a22] animate-heart-beat"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path
                    d="M12 19.5s-7.5-4.8-9.2-9.1C1.4 6.9 3.8 3.5 7.4 3.5c2 0 3.7 1.1 4.6 2.7.9-1.6 2.6-2.7 4.6-2.7 3.6 0 6 3.4 4.6 6.9-1.7 4.3-9.2 9.1-9.2 9.1Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Aesthetic drifting ambient leaves around mascot */}
              <div
                className="hidden sm:block absolute right-6 top-8 text-[#5c9e72]/55 animate-leaf-sway pointer-events-none"
                aria-hidden="true"
              >
                <svg viewBox="0 0 28 28" className="w-6 h-6" fill="currentColor">
                  <path d="M23 5C14 5 7 11 5 21c9-2 16-8 18-16Z" />
                </svg>
              </div>
              <div
                className="hidden sm:block absolute left-10 bottom-16 text-[#4d8f65]/45 animate-leaf-sway-alt pointer-events-none"
                aria-hidden="true"
              >
                <svg viewBox="0 0 28 28" className="w-5 h-5" fill="currentColor">
                  <path d="M23 5C14 5 7 11 5 21c9-2 16-8 18-16Z" />
                </svg>
              </div>
              <div
                className="hidden sm:block absolute right-2 bottom-28 text-[#3b7b5f]/40 animate-float-slow pointer-events-none"
                aria-hidden="true"
              >
                <span className="block w-2.5 h-2.5 rounded-full bg-current" />
              </div>

              <div className="relative flex flex-col items-center">
                <img
                  src="/mascot.png"
                  alt="Climeto Earth mascot holding a potted sprout and tote bag"
                  className="w-[270px] sm:w-[320px] md:w-[360px] lg:w-[380px] h-auto object-contain select-none relative z-10 animate-float-slow"
                />
                {/* Soft natural ground shadow synced with float */}
                <div
                  className="w-[190px] sm:w-[220px] h-5 -mt-3 rounded-full bg-[#193b2d]/15 blur-md animate-shadow-breathe"
                  aria-hidden="true"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
