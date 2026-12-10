import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  CloudUpload,
  FileText,
  FolderCheck,
  LayoutDashboard,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

function DashboardMockup() {
  return (
    <div className="relative w-full max-w-[680px] xl:max-w-[740px] mx-auto lg:ml-auto lg:mr-0">
      {/* Main tilted white SaaS window */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-[#e4e4e7] shadow-[0_24px_60px_-18px_rgba(10,10,10,0.14)] overflow-hidden transform sm:-rotate-[1.5deg] sm:hover:-rotate-[0.4deg] hover:-translate-y-1 transition-all duration-500 ease-out">
        {/* Top app bar */}
        <div className="h-9 sm:h-10 px-3 sm:px-4 border-b border-[#f0f0f2] flex items-center justify-between bg-[#fafafa]">
          <div className="flex items-center gap-2 text-[10.5px] sm:text-[11px] text-[#3f3f46]">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#f0fdf4] text-[#15803d] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
              Workspace
            </span>
            <span className="hidden sm:inline text-[#52525b]">FY 2025-26</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#f4f4f5] text-[10.5px] text-[#52525b]">
              <Search className="w-3 h-3" />
              <span>Search filings...</span>
            </div>
            <div className="w-6 h-6 rounded-full bg-[#0a0a0a] text-white text-[10px] font-semibold flex items-center justify-center">
              MK
            </div>
          </div>
        </div>

        {/* Body layout: Sidebar + Main Content */}
        <div className="flex flex-col sm:flex-row sm:min-h-[380px]">
          {/* Left Sidebar (hidden on narrow mobile, shown on sm+) */}
          <div className="hidden sm:flex w-[145px] md:w-[155px] shrink-0 border-r border-[#f0f0f2] bg-[#fafafa] p-3.5 flex-col justify-between">
            <div>
              <div className="mb-5 px-1 pt-0.5">
                <img
                  src="/maklerr-logo-black.png"
                  alt="maklerr."
                  className="h-4 w-auto object-contain"
                />
              </div>

              <div className="text-[9.5px] uppercase tracking-wider text-[#52525b] px-2 mb-2 font-semibold">
                Menu
              </div>
              <ul className="space-y-1 text-[11.5px]">
                <li className="flex items-center gap-2 px-2.5 py-2 rounded-md bg-[#0a0a0a] text-white font-semibold">
                  <LayoutDashboard className="w-3.5 h-3.5 text-[#22c55e]" />
                  <span>Overview</span>
                </li>
                <li className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#27272a] font-medium">
                  <FileText className="w-3.5 h-3.5 text-[#52525b]" />
                  <span>Documents</span>
                </li>
                <li className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#27272a] font-medium">
                  <FolderCheck className="w-3.5 h-3.5 text-[#52525b]" />
                  <span>Reports</span>
                </li>
                <li className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#27272a] font-medium">
                  <Settings className="w-3.5 h-3.5 text-[#52525b]" />
                  <span>Settings</span>
                </li>
              </ul>
            </div>

            {/* Bottom Dropzone Box */}
            <div className="mt-4 pt-2">
              <div className="rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] p-3 text-center">
                <div className="w-7 h-7 rounded-full bg-[#0a0a0a] text-[#22c55e] flex items-center justify-center mx-auto mb-1.5">
                  <CloudUpload className="w-4 h-4" />
                </div>
                <div className="text-[10.5px] font-semibold text-[#0a0a0a]">
                  Drop Files
                </div>
                <div className="text-[9px] text-[#3f3f46]">PDF, CSV, XLSX</div>
              </div>
            </div>
          </div>

          {/* Main Dashboard Area */}
          <div className="flex-1 p-3.5 sm:p-5 bg-white min-w-0">
            {/* Header row */}
            <div className="flex items-center justify-between mb-3 sm:mb-3.5">
              <div>
                <div className="text-[10px] text-[#52525b]">Good morning, Team</div>
                <div className="text-[13.5px] sm:text-[15px] font-bold text-[#0a0a0a]">
                  Compliance Overview
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f0fdf4] text-[#15803d] text-[10px] font-semibold border border-[#bbf7d0]">
                  Active
                </span>
                <span className="w-7 h-7 rounded-full bg-[#0a0a0a] text-white text-[10px] font-bold flex items-center justify-center">
                  MK
                </span>
              </div>
            </div>

            {/* Status Banner */}
            <div className="relative overflow-hidden flex items-center justify-between px-3 py-2 sm:py-2.5 rounded-lg bg-[#f4f4f5] border border-[#e4e4e7] mb-3 sm:mb-3.5">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-shimmer-sweep"
                aria-hidden="true"
              />
              <div className="flex items-center gap-2.5 relative z-10 min-w-0">
                <div className="w-6 h-6 rounded-md bg-[#0a0a0a] text-[#22c55e] flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10.5px] font-semibold text-[#0a0a0a] truncate">
                    All declarations validated for Q4 filing
                  </div>
                  <div className="text-[9px] text-[#3f3f46] truncate">
                    Auto-sync enabled across 3 facilities
                  </div>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-[#3f3f46] shrink-0 ml-2" />
            </div>

            {/* 3 KPI cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5 mb-3 sm:mb-3.5">
              <div className="rounded-lg border border-[#e4e4e7] bg-[#fafafa] p-2 sm:p-2.5">
                <div className="flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-[9.5px] text-[#3f3f46] font-medium mb-1">
                  <span className="w-4 h-4 rounded-full bg-[#f0fdf4] text-[#16a34a] flex items-center justify-center shrink-0">
                    <FileText className="w-2.5 h-2.5" />
                  </span>
                  <span className="truncate">Captured</span>
                </div>
                <div className="text-[13.5px] sm:text-[15px] font-bold text-[#0a0a0a] leading-tight">
                  1,248
                </div>
                <div className="text-[8.5px] sm:text-[9px] font-semibold text-[#16a34a] truncate">
                  +14% this month
                </div>
              </div>

              <div className="rounded-lg border border-[#e4e4e7] bg-[#fafafa] p-2 sm:p-2.5">
                <div className="flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-[9.5px] text-[#3f3f46] font-medium mb-1">
                  <span className="w-4 h-4 rounded-full bg-[#f0fdf4] text-[#16a34a] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-2.5 h-2.5" />
                  </span>
                  <span className="truncate">Verified</span>
                </div>
                <div className="text-[13.5px] sm:text-[15px] font-bold text-[#0a0a0a] leading-tight">
                  98.4%
                </div>
                <div className="text-[8.5px] sm:text-[9px] font-semibold text-[#16a34a] truncate">
                  Audit ready
                </div>
              </div>

              <div className="rounded-lg border border-[#e4e4e7] bg-[#fafafa] p-2 sm:p-2.5">
                <div className="flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-[9.5px] text-[#3f3f46] font-medium mb-1">
                  <span className="w-4 h-4 rounded-full bg-[#f0fdf4] text-[#16a34a] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-2.5 h-2.5" />
                  </span>
                  <span className="truncate">Pending</span>
                </div>
                <div className="text-[13.5px] sm:text-[15px] font-bold text-[#0a0a0a] leading-tight">
                  12
                </div>
                <div className="text-[8.5px] sm:text-[9px] text-[#52525b] truncate">
                  Due next week
                </div>
              </div>
            </div>

            {/* Bottom 2-column chart + tasks */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
              {/* Chart Card */}
              <div className="sm:col-span-7 rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10.5px] font-semibold text-[#0a0a0a]">
                    Compliance Trend
                  </span>
                  <span className="text-[9px] text-[#16a34a] font-semibold">
                    +22.4%
                  </span>
                </div>
                <svg
                  viewBox="0 0 180 72"
                  className="w-full h-[80px] overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="18" x2="180" y2="18" stroke="#e4e4e7" strokeWidth="1" />
                  <line x1="0" y1="38" x2="180" y2="38" stroke="#e4e4e7" strokeWidth="1" />
                  <line x1="0" y1="58" x2="180" y2="58" stroke="#e4e4e7" strokeWidth="1" />
                  <path
                    d="M4 60 L22 55 L36 57 L52 46 L68 49 L84 37 L102 39 L120 24 L138 27 L154 14 L174 11 L174 68 L4 68 Z"
                    fill="url(#chartFill)"
                  />
                  <path
                    d="M4 60 L22 55 L36 57 L52 46 L68 49 L84 37 L102 39 L120 24 L138 27 L154 14 L174 11"
                    fill="none"
                    stroke="#0a0a0a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-draw-path"
                  />
                  <circle cx="174" cy="11" r="6" fill="#22c55e" fillOpacity="0.25" className="animate-pulse" />
                  <circle cx="174" cy="11" r="3" fill="#22c55e" stroke="#ffffff" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Tasks Card */}
              <div className="sm:col-span-5 rounded-xl border border-[#e4e4e7] bg-[#fafafa] p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10.5px] font-semibold text-[#0a0a0a]">
                    Tasks
                  </span>
                  <span className="text-[9px] text-[#52525b]">3 open</span>
                </div>
                <div className="space-y-2">
                  {[
                    { title: 'EPR Filing', sub: 'Verified • 2m ago' },
                    { title: 'Invoice Audit', sub: 'In review • 1h ago' },
                    { title: 'Annual Return', sub: 'Due Friday' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-md bg-white border border-[#e4e4e7] px-2.5 py-2"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold text-[#0a0a0a] truncate">
                          {item.title}
                        </div>
                        <div className="text-[8.5px] text-[#52525b] truncate">
                          {item.sub}
                        </div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-[#52525b] shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating small pill overlapping bottom-left edge of dashboard */}
      <div className="hidden sm:flex items-center gap-2.5 bg-white border border-[#e4e4e7] shadow-[0_12px_28px_-8px_rgba(10,10,10,0.16)] rounded-xl px-3.5 py-2.5 absolute left-[-18px] bottom-[96px] -rotate-[1.5deg] animate-float-slow">
        <span className="w-6 h-6 rounded-md bg-[#0a0a0a] text-[#22c55e] text-[11px] font-bold flex items-center justify-center">
          +
        </span>
        <div>
          <div className="text-[11px] font-bold text-[#0a0a0a] leading-none">
            98.4%
          </div>
          <div className="text-[9px] text-[#3f3f46] mt-0.5">Match accuracy</div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 md:pt-14 md:pb-24"
    >
      {/* Subtle concentric rings centered behind the dashboard mockup */}
      <div
        className="pointer-events-none absolute right-[-80px] top-[-30px] w-[760px] h-[760px] hidden md:block animate-ring-pulse"
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-full border border-[#e4e4e7]" />
        <div className="absolute inset-[95px] rounded-full border border-[#e4e4e7]" />
        <div className="absolute inset-[190px] rounded-full border border-[#dcfce7]" />
        <div className="absolute inset-[120px] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.08)_0%,rgba(250,250,250,0)_70%)]" />
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          {/* Left Column: Only headline, concise text & single Join The Waitlist button */}
          <div className="lg:col-span-5">
            <h1
              style={{ animationDelay: '80ms' }}
              className="animate-fade-up text-[40px] sm:text-[56px] lg:text-[66px] xl:text-[72px] leading-[1.03] tracking-[-0.03em] font-extrabold text-[#0a0a0a] mb-4 sm:mb-5"
            >
              Compliance
              <span className="block font-serif italic font-normal text-[#16a34a] text-[44px] sm:text-[60px] lg:text-[70px] xl:text-[76px] leading-[1.04]">
                made clear.
              </span>
            </h1>

            <p
              style={{ animationDelay: '160ms' }}
              className="animate-fade-up text-[15px] sm:text-[17px] leading-[1.6] text-[#27272a] max-w-[440px] mb-6 sm:mb-8"
            >
              maklerr gives teams one calm, intelligent place to collect,
              process, and act on the documents behind environmental compliance.
            </p>

            {/* Single Waitlist CTA Button */}
            <div
              style={{ animationDelay: '240ms' }}
              className="animate-fade-up"
            >
              <button
                type="button"
                onClick={scrollToContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#0a0a0a] hover:bg-[#1a1a1a] text-white text-[14.5px] sm:text-[15px] font-semibold px-6 sm:px-7 py-3.5 sm:py-4 rounded-md shadow-sm hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group"
              >
                <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
                <span>Join The Waitlist</span>
                <ArrowRight className="w-4 h-4 text-[#22c55e] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column: Dashboard Mockup */}
          <div
            style={{ animationDelay: '160ms' }}
            className="lg:col-span-7 animate-fade-up"
          >
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
