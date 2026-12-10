const MOTES = [
  { left: '8%', size: 6, duration: '14s', delay: '0s', opacity: 0.28 },
  { left: '19%', size: 8, duration: '18s', delay: '-5s', opacity: 0.22 },
  { left: '31%', size: 5, duration: '15s', delay: '-9s', opacity: 0.25 },
  { left: '46%', size: 7, duration: '20s', delay: '-3s', opacity: 0.2 },
  { left: '62%', size: 6, duration: '16s', delay: '-11s', opacity: 0.26 },
  { left: '74%', size: 9, duration: '21s', delay: '-7s', opacity: 0.18 },
  { left: '86%', size: 5, duration: '14s', delay: '-2s', opacity: 0.25 },
  { left: '93%', size: 7, duration: '19s', delay: '-13s', opacity: 0.2 },
];

export function BackgroundMotion() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Slow drifting ambient gradient orbs */}
      <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#cce4d2]/45 blur-[95px] animate-orb-1" />
      <div className="absolute top-[32%] -right-28 w-[560px] h-[560px] rounded-full bg-[#c1dfca]/40 blur-[110px] animate-orb-2" />
      <div className="absolute -bottom-36 left-[25%] w-[500px] h-[500px] rounded-full bg-[#d3e8d8]/50 blur-[100px] animate-orb-3" />

      {/* Subtle flowing contour waves */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-[112%] h-full -left-[6%] opacity-45 animate-wave-drift"
      >
        <path
          d="M-60 210 C 260 120, 540 310, 880 220 C 1180 140, 1340 240, 1520 170"
          stroke="#b8d5bf"
          strokeWidth="1.25"
        />
        <path
          d="M-60 470 C 290 560, 620 360, 940 460 C 1220 550, 1380 420, 1520 480"
          stroke="#c2dcc8"
          strokeWidth="1.25"
        />
        <path
          d="M-60 730 C 310 640, 640 810, 980 710 C 1250 630, 1390 730, 1520 690"
          stroke="#b8d5bf"
          strokeWidth="1.15"
        />
      </svg>

      {/* Subtle rising eco motes */}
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
          className="absolute -bottom-6 rounded-full bg-[#3b7b5f] animate-mote-rise"
        />
      ))}
    </div>
  );
}
