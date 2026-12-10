export function MacklerrLogo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-6 h-6' : 'w-9 h-9';
  const titleClass =
    size === 'sm'
      ? `text-[14px] font-bold tracking-tight leading-none ${light ? 'text-white' : 'text-[#071b14]'}`
      : `text-[18px] font-bold tracking-tight leading-none ${light ? 'text-white' : 'text-[#071b14]'}`;
  const subClass =
    size === 'sm'
      ? `text-[10px] leading-tight ${light ? 'text-white/85' : 'text-[#364940]'}`
      : `text-[11px] leading-tight mt-0.5 ${light ? 'text-white/85' : 'text-[#364940]'}`;

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSize}
        aria-hidden="true"
      >
        {/* Organic dark-green / white planet-leaf emblem matching Macklerr brand mark */}
        <path
          d="M18 3C9.716 3 3 9.716 3 18c0 6.89 4.646 12.696 10.975 14.455.662.184 1.325-.29 1.325-.977v-4.29c0-1.69.92-3.25 2.4-4.07a5.2 5.2 0 0 1 5.05.03c1.45.82 2.35 2.36 2.35 4.03v3.52c0 .63.61 1.07 1.21.86C31.14 29.88 33 24.16 33 18c0-8.284-6.716-15-15-15Z"
          fill={light ? '#ffffff' : '#0d382e'}
        />
        <path
          d="M14.2 12.8c2.9-.8 5.9.8 6.9 3.6.3.9.2 1.9-.2 2.7-.9-.3-1.9-.3-2.9 0-1.7.5-3.1 1.7-3.9 3.2-.6-1-.9-2.2-.9-3.4 0-2.7.4-5.4 1-6.1Z"
          fill={light ? '#0b362c' : '#eff5ee'}
        />
        <circle
          cx="23.5"
          cy="12.5"
          r="2.2"
          fill={light ? '#0b362c' : '#eff5ee'}
        />
      </svg>
      <div className="flex flex-col">
        <span className={titleClass}>Macklerr</span>
        {size !== 'sm' && <span className={subClass}>by Climeto</span>}
      </div>
    </div>
  );
}
