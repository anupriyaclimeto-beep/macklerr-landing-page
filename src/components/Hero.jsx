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
import { MacklerrLogo } from './Logo';

function DashboardMockup() {
  return (
    <div className="relative w-full max-w-[680px] xl:max-w-[740px] mx-auto lg:ml-auto lg:mr-0">
      {/* Main tilted white SaaS window */}
      <div className="bg-white rounded-2xl border border-[#dce6de] shadow-[0_28px_70px_-18px_rgba(13,56,46,0.16)] overflow-hidden transform -rotate-[1.5deg] hover:-rotate-[0.4deg] hover:-translate-y-1 transition-all duration-500 ease-out">
        {/* Top app bar */}
        <div className="h-10 px-4 border-b border-[#edf3ee] flex items-center justify-between bg-[#fafcfa]">
          <div className="flex items-center gap-2 text-[11px] text-[#3c5047]">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#eef5ef] text-[#1d4b36] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#256348] animate-pulse" />
              Workspace
            </span>
            <span className="hidden sm:inline text-[#4e6158]">FY 2025-26</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#f2f6f3] text-[10.5px] text-[#45584f]">
              <Search className="w-3 h-3" />
              <span>Search filings...</span>
            </div>
            <div className="w-6 h-6 rounded-full bg-[#e3efe6] text-[#0d382e] text-[10px] font-semibold flex items-center justify-center">
              CL
            </div>
          </div>
        </div>

        {/* Body layout: Sidebar + Main Content */}
        <div className="flex min-h-[340px] sm:min-h-[380px]">
          {/* Left Sidebar */}
          <div className="w-[130px] sm:w-[155px] shrink-0 border-r border-[#edf3ee] bg-[#fbfdfb] p-3.5 flex flex-col justify-between">
            <div>
              <div className="mb-5 px-1">
                <MacklerrLogo size="sm" />
              </div>

              <div className="text-[9.5px] uppercase tracking-wider text-[#566960] px-2 mb-2 font-semibold">
                Menu
              </div>
              <ul className="space-y-1 text-[11.5px]">
                <li className="flex items-center gap-2 px-2.5 py-2 rounded-md bg-[#e7f2ea] text-[#08241d] font-semibold">
                  <LayoutDashboard className="w-3.5 h-3.5 text-[#1f5c41]" />
                  <span>Overview</span>
                </li>
                <li className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#2d4037] font-medium">
                  <FileText className="w-3.5 h-3.5 text-[#495c53]" />
                  <span>Documents</span>
                </li>
                <li className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#2d4037] font-medium">
                  <FolderCheck className="w-3.5 h-3.5 text-[#495c53]" />
                  <span>Reports</span>
                </li>
                <li className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#2d4037] font-medium">
                  <Settings className="w-3.5 h-3.5 text-[#495c53]" />
                  <span>Settings</span>
                </li>
              </ul>
            </div>

            {/* Bottom Dropzone Box */}
            <div className="mt-4 pt-2">
              <div className="rounded-xl bg-[#ebf5ee] border border-[#d7e8dc] p-3 text-center">
                <div className="w-7 h-7 rounded-full bg-[#0d382e] text-white flex items-center justify-center mx-auto mb-1.5">
                  <CloudUpload className="w-4 h-4" />
                </div>
                <div className="text-[10.5px] font-semibold text-[#0c261d]">
                  Drop Files
                </div>
                <div className="text-[9px] text-[#3b4e45]">PDF, CSV, XLSX</div>
              </div>
            </div>
          </div>

          {/* Main Dashboard Area */}
          <div className="flex-1 p-4 sm:p-5 bg-white">
            {/* Header row */}
            <div className="flex items-center justify-between mb-3.5">
              <div>
                <div className="text-[10px] text-[#45584f]">Good morning, Team</div>
                <div className="text-[14px] sm:text-[15px] font-bold text-[#071b14]">
                  Compliance Overview
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#edf5ef] text-[#1d4b36] text-[10px] font-semibold">
                  Active
                </span>
                <span className="w-7 h-7 rounded-full bg-[#e3efe6] text-[#0d382e] text-[10px] font-bold flex items-center justify-center">
                  MK
                </span>
              </div>
            </div>

            {/* Status Banner */}
            <div className="relative overflow-hidden flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#ecf6ef] border border-[#d9eadf] mb-3.5">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-shimmer-sweep"
                aria-hidden="true"
              />
              <div className="flex items-center gap-2.5 relative z-10">
                <div className="w-6 h-6 rounded-md bg-[#256348] text-white flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[10.5px] font-semibold text-[#0c261d]">
                    All declarations validated for Q4 filing
                  </div>
                  <div className="text-[9px] text-[#35483f]">
                    Auto-sync enabled across 3 facilities
                  </div>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-[#35483f]" />
            </div>

            {/* 3 KPI cards */}
            <div className="grid grid-cols-3 gap-2.5 mb-3.5">
              <div className="rounded-lg border border-[#edf2ee] bg-[#fbfdfb] p-2.5">
                <div className="flex items-center gap-1.5 text-[9.5px] text-[#3c5047] font-medium mb-1">
                  <span className="w-4 h-4 rounded-full bg-[#e4f1e8] text-[#143d2c] flex items-center justify-center">
                    <FileText className="w-2.5 h-2.5" />
                  </span>
                  <span>Captured</span>
                </div>
                <div className="text-[15px] font-bold text-[#071b14] leading-tight">
                  1,248
                </div>
                <div className="text-[9px] font-medium text-[#256348]">+14% this month</div>
              </div>

              <div className="rounded-lg border border-[#edf2ee] bg-[#fbfdfb] p-2.5">
                <div className="flex items-center gap-1.5 text-[9.5px] text-[#3c5047] font-medium mb-1">
                  <span className="w-4 h-4 rounded-full bg-[#e4f1e8] text-[#143d2c] flex items-center justify-center">
                    <ShieldCheck className="w-2.5 h-2.5" />
                  </span>
                  <span>Verified</span>
                </div>
                <div className="text-[15px] font-bold text-[#071b14] leading-tight">
                  98.4%
                </div>
                <div className="text-[9px] font-medium text-[#256348]">Audit ready</div>
              </div>

              <div className="rounded-lg border border-[#edf2ee] bg-[#fbfdfb] p-2.5">
                <div className="flex items-center gap-1.5 text-[9.5px] text-[#3c5047] font-medium mb-1">
                  <span className="w-4 h-4 rounded-full bg-[#e4f1e8] text-[#143d2c] flex items-center justify-center">
                    <TrendingUp className="w-2.5 h-2.5" />
                  </span>
                  <span>Pending</span>
                </div>
                <div className="text-[15px] font-bold text-[#071b14] leading-tight">
                  12
                </div>
                <div className="text-[9px] text-[#45584f]">Due next week</div>
              </div>
            </div>

            {/* Bottom 2-column chart + tasks */}
            <div className="grid grid-cols-12 gap-3">
              {/* Chart Card */}
              <div className="col-span-7 rounded-xl border border-[#edf2ee] bg-[#fcfefd] p-3 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10.5px] font-semibold text-[#0c261d]">
                    Compliance Trend
                  </span>
                  <span className="text-[9px] text-[#256348] font-semibold">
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
                      <stop offset="0%" stopColor="#3b7b5f" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#3b7b5f" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  {/* Grid lines */}
                  <line x1="0" y1="18" x2="180" y2="18" stroke="#eef3ef" strokeWidth="1" />
                  <line x1="0" y1="38" x2="180" y2="38" stroke="#eef3ef" strokeWidth="1" />
                  <line x1="0" y1="58" x2="180" y2="58" stroke="#eef3ef" strokeWidth="1" />
                  {/* Area */}
                  <path
                    d="M4 60 L22 55 L36 57 L52 46 L68 49 L84 37 L102 39 L120 24 L138 27 L154 14 L174 11 L174 68 L4 68 Z"
                    fill="url(#chartFill)"
                  />
                  {/* Line */}
                  <path
                    d="M4 60 L22 55 L36 57 L52 46 L68 49 L84 37 L102 39 L120 24 L138 27 L154 14 L174 11"
                    fill="none"
                    stroke="#1c4a38"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-draw-path"
                  />
                  <circle cx="174" cy="11" r="6" fill="#256348" fillOpacity="0.22" className="animate-pulse" />
                  <circle cx="174" cy="11" r="3" fill="#256348" stroke="#ffffff" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Tasks Card */}
              <div className="col-span-5 rounded-xl border border-[#edf2ee] bg-[#fcfefd] p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10.5px] font-semibold text-[#0c261d]">
                    Tasks
                  </span>
                  <span className="text-[9px] text-[#45584f]">3 open</span>
                </div>
                <div className="space-y-2">
                  {[
                    { title: 'EPR Filing', sub: 'Verified • 2m ago' },
                    { title: 'Invoice Audit', sub: 'In review • 1h ago' },
                    { title: 'Annual Return', sub: 'Due Friday' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between rounded-md bg-white border border-[#eef3ef] px-2.5 py-2"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold text-[#0c261d] truncate">
                          {item.title}
                        </div>
                        <div className="text-[8.5px] text-[#45584f] truncate">
                          {item.sub}
                        </div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-[#566960] shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating small pill overlapping bottom-left edge of dashboard */}
      <div className="hidden sm:flex items-center gap-2.5 bg-white border border-[#dce6de] shadow-[0_12px_28px_-8px_rgba(13,56,46,0.18)] rounded-xl px-3.5 py-2.5 absolute left-[-18px] bottom-[96px] -rotate-[1.5deg] animate-float-slow">
        <span className="w-6 h-6 rounded-md bg-[#0d382e] text-white text-[10px] font-bold flex items-center justify-center">
          +
        </span>
        <div>
          <div className="text-[11px] font-bold text-[#071b14] leading-none">
            98.4%
          </div>
          <div className="text-[9px] text-[#3c5047] mt-0.5">Match accuracy</div>
        </div>
      </div>
    </div>
  );
}

function AvatarStack() {
  const avatars = [
    {
      bg: 'from-[#d9c4b0] to-[#b89779]',
      hair: '#2b211b',
      skin: '#f0cbb1',
      shirt: '#204d3d',
    },
    {
      bg: 'from-[#c8d8ce] to-[#9ab8a8]',
      hair: '#1c1b1a',
      skin: '#e2b494',
      shirt: '#0d382e',
    },
    {
      bg: 'from-[#cbd5e1] to-[#94a3b8]',
      hair: '#3a2a21',
      skin: '#f4d3bc',
      shirt: '#3b7b5f',
    },
  ];

  return (
    <div className="flex items-center -space-x-2">
      {avatars.map((a, idx) => (
        <div
          key={idx}
          className={`w-8 h-8 rounded-full border-2 border-[#eff5ee] bg-gradient-to-br ${a.bg} overflow-hidden flex items-end justify-center shadow-sm`}
        >
          <svg viewBox="0 0 28 28" className="w-full h-full" aria-hidden="true">
            <circle cx="14" cy="11" r="5" fill={a.skin} />
            <path
              d="M9 10.5c0-3.2 2.2-5.5 5-5.5s5 2.3 5 5.5c-.7-1.4-2.1-2.2-5-2.2s-4.3.8-5 2.2Z"
              fill={a.hair}
            />
            <path
              d="M5.5 28c.8-4.8 4.2-7.5 8.5-7.5s7.7 2.7 8.5 7.5H5.5Z"
              fill={a.shirt}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-6 pb-12 md:pt-8 md:pb-16">
      {/* Subtle concentric rings centered behind the dashboard mockup */}
      <div
        className="pointer-events-none absolute right-[-80px] top-[-30px] w-[760px] h-[760px] hidden md:block animate-ring-pulse"
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-full border border-[#dce8dd]/75" />
        <div className="absolute inset-[95px] rounded-full border border-[#dce8dd]/75" />
        <div className="absolute inset-[190px] rounded-full border border-[#dce8dd]/65" />
        <div className="absolute inset-[120px] rounded-full bg-[radial-gradient(circle,rgba(220,236,222,0.45)_0%,rgba(239,245,238,0)_70%)]" />
      </div>

      {/* Subtle floating botanical leaf accents in hero */}
      <div
        className="pointer-events-none absolute left-[46%] top-12 hidden lg:block opacity-35 animate-leaf-sway"
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 28" className="w-6 h-6 text-[#3b7b5f]" fill="currentColor">
          <path d="M23 5C14 5 7 11 5 21c9-2 16-8 18-16Zm-14.2 12.2c2.5-3.4 6-6.2 10.1-8.1-3.3 2.8-6.1 6-8.3 9.7l-1.8-1.6Z" />
        </svg>
      </div>
      <div
        className="pointer-events-none absolute right-[8%] bottom-10 hidden lg:block opacity-30 animate-leaf-sway-alt"
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 28" className="w-5 h-5 text-[#256348]" fill="currentColor">
          <path d="M23 5C14 5 7 11 5 21c9-2 16-8 18-16Zm-14.2 12.2c2.5-3.4 6-6.2 10.1-8.1-3.3 2.8-6.1 6-8.3 9.7l-1.8-1.6Z" />
        </svg>
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <div
              style={{ animationDelay: '40ms' }}
              className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#dcebe0] text-[#174633] text-[12.5px] font-semibold mb-4"
            >
              <span className="w-2 h-2 rounded-full bg-[#256348] animate-pulse" />
              <span>A Climeto Product</span>
            </div>

            <h1
              style={{ animationDelay: '120ms' }}
              className="animate-fade-up text-[48px] sm:text-[58px] lg:text-[66px] xl:text-[72px] leading-[1.02] tracking-[-0.03em] font-bold text-[#071b14] mb-4"
            >
              Compliance
              <span className="block font-serif italic font-normal text-[#256348] text-[52px] sm:text-[62px] lg:text-[70px] xl:text-[76px] leading-[1.03]">
                made clear.
              </span>
            </h1>

            <p
              style={{ animationDelay: '200ms' }}
              className="animate-fade-up text-[16px] sm:text-[17px] leading-[1.55] text-[#243830] max-w-[440px] mb-6"
            >
              Macklerr gives teams one calm, intelligent place to collect,
              process, and act on the documents behind environmental compliance.
            </p>

            {/* CTA Buttons */}
            <div
              style={{ animationDelay: '280ms' }}
              className="animate-fade-up flex flex-wrap items-center gap-6 mb-7"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 bg-[#0d382e] hover:bg-[#144b3e] text-white text-[14.5px] font-medium px-6 py-3 rounded-md shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>Talk to our team</span>
                <ChevronDown className="w-4 h-4 opacity-85" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#071b14] hover:text-[#256348] transition-colors group"
              >
                <span>Explore Macklerr</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Trusted by row */}
            <div
              style={{ animationDelay: '360ms' }}
              className="animate-fade-up flex items-center gap-3.5"
            >
              <AvatarStack />
              <div className="text-[12.5px] leading-tight">
                <div className="font-semibold text-[#0f241c]">
                  Trusted by 1,200+ businesses
                </div>
                <div className="text-[#364940]">across India</div>
              </div>
            </div>
          </div>

          {/* Right Column: Dashboard Mockup */}
          <div
            style={{ animationDelay: '180ms' }}
            className="lg:col-span-7 animate-fade-up"
          >
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
