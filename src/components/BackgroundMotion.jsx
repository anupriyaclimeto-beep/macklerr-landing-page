const MOTES = [
  { left: '8%', size: 6, duration: '14s', delay: '0s', opacity: 0.25 },
  { left: '20%', size: 7, duration: '18s', delay: '-5s', opacity: 0.2 },
  { left: '34%', size: 5, duration: '15s', delay: '-9s', opacity: 0.24 },
  { left: '49%', size: 7, duration: '20s', delay: '-3s', opacity: 0.18 },
  { left: '64%', size: 6, duration: '16s', delay: '-11s', opacity: 0.24 },
  { left: '78%', size: 8, duration: '21s', delay: '-7s', opacity: 0.16 },
  { left: '89%', size: 5, duration: '14s', delay: '-2s', opacity: 0.24 },
];

export function BackgroundMotion() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Subtle monochrome + #22c55e emerald ambient orbs */}
      <div className="absolute -top-36 -left-24 w-[520px] h-[520px] rounded-full bg-[#22c55e]/10 blur-[110px] animate-orb-1" />
      <div className="absolute top-[30%] -right-28 w-[540px] h-[540px] rounded-full bg-[#e4e4e7]/70 blur-[120px] animate-orb-2" />
      <div className="absolute -bottom-36 left-[28%] w-[480px] h-[480px] rounded-full bg-[#22c55e]/10 blur-[110px] animate-orb-3" />

      {/* Subtle flowing contour waves */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-[112%] h-full -left-[6%] opacity-50 animate-wave-drift"
      >
        <path
          d="M-60 210 C 260 120, 540 310, 880 220 C 1180 140, 1340 240, 1520 170"
          stroke="#e4e4e7"
          strokeWidth="1.25"
        />
        <path
          d="M-60 470 C 290 560, 620 360, 940 460 C 1220 550, 1380 420, 1520 480"
          stroke="#dcfce7"
          strokeWidth="1.4"
        />
        <path
          d="M-60 730 C 310 640, 640 810, 980 710 C 1250 630, 1390 730, 1520 690"
          stroke="#e4e4e7"
          strokeWidth="1.15"
        />
      </svg>

      {/* Subtle rising emerald dots echoing the maklerr. green dot */}
      {MOTES.map((mote, index) => (
        <span
          key={index}
          style={{
            left: mote.left,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            opacity: mote.opacity,
            animationDuration: mote.duration,
            animationDelay: mote.delay,
          }}
          className="absolute -bottom-6 rounded-full bg-[#22c55e] animate-mote-rise"
        />
      ))}
    </div>
  );
}
