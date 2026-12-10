import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Mail, Phone, Search } from 'lucide-react';
import { Reveal } from './Reveal';

const COUNTRY_CODES = [
  { iso: 'IN', name: 'India', code: '+91' },
  { iso: 'US', name: 'United States', code: '+1' },
  { iso: 'GB', name: 'United Kingdom', code: '+44' },
  { iso: 'AE', name: 'United Arab Emirates', code: '+971' },
  { iso: 'SG', name: 'Singapore', code: '+65' },
  { iso: 'AU', name: 'Australia', code: '+61' },
  { iso: 'CA', name: 'Canada', code: '+1' },
  { iso: 'DE', name: 'Germany', code: '+49' },
  { iso: 'FR', name: 'France', code: '+33' },
  { iso: 'NL', name: 'Netherlands', code: '+31' },
  { iso: 'CH', name: 'Switzerland', code: '+41' },
  { iso: 'SE', name: 'Sweden', code: '+46' },
  { iso: 'JP', name: 'Japan', code: '+81' },
  { iso: 'KR', name: 'South Korea', code: '+82' },
  { iso: 'CN', name: 'China', code: '+86' },
  { iso: 'SA', name: 'Saudi Arabia', code: '+966' },
  { iso: 'MY', name: 'Malaysia', code: '+60' },
  { iso: 'ID', name: 'Indonesia', code: '+62' },
  { iso: 'TH', name: 'Thailand', code: '+66' },
  { iso: 'BD', name: 'Bangladesh', code: '+880' },
  { iso: 'NP', name: 'Nepal', code: '+977' },
  { iso: 'LK', name: 'Sri Lanka', code: '+94' },
  { iso: 'ZA', name: 'South Africa', code: '+27' },
  { iso: 'BR', name: 'Brazil', code: '+55' },
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    country: COUNTRY_CODES[0],
    mobile: '',
    query: '',
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const filteredCountries = COUNTRY_CODES.filter((item) => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.code.includes(q) ||
      item.iso.toLowerCase().includes(q)
    );
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSelectCountry = (country) => {
    setFormData((prev) => ({ ...prev, country }));
    setDropdownOpen(false);
    setCountrySearch('');
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      mobile: '',
      query: '',
    }));
  };

  return (
    <section id="contact" className="py-12 md:py-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#3c5047] mb-4 flex items-center gap-2">
          <span>// 04</span>
          <span className="text-[#256348]">•</span>
          <span>CONTACT</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5">
            <h2 className="text-[40px] sm:text-[46px] lg:text-[52px] leading-[1.07] tracking-[-0.025em] font-bold text-[#071b14] mb-5">
              Have a
              <span className="block">question?</span>
              <span className="block font-serif italic font-normal text-[#256348]">
                We&apos;re listening.
              </span>
            </h2>

            <p className="text-[15.5px] lg:text-[16.5px] leading-[1.6] text-[#243830] max-w-[400px] mb-7">
              Tell us a little about what you&apos;re working on. A real person
              from the Macklerr team will get back to you.
            </p>

            <div className="space-y-3.5 text-[14px] font-medium text-[#182b23]">
              <a
                href="mailto:hello@macklerr.com"
                className="flex items-center gap-3.5 hover:text-[#256348] transition-colors group"
              >
                <span className="w-7 h-7 rounded-md bg-[#dcebe0] group-hover:bg-[#0d382e] text-[#1d543c] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <span>hello@macklerr.com</span>
              </a>

              <div className="flex items-center gap-3.5">
                <span className="w-7 h-7 rounded-md bg-[#dcebe0] text-[#1d543c] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <span>+91 98765 43210</span>
                <span className="text-[#3c5047] ml-2">India</span>
              </div>
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={120} className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[13px] font-semibold text-[#0f241c] mb-2"
                  >
                    Full Name <span className="text-[#256348]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full h-11 px-4 rounded-md bg-[#f8fbf7] border border-[#c7d8cb] text-[14px] text-[#071b14] placeholder:text-[#66786f] focus:outline-none focus:border-[#256348] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[13px] font-semibold text-[#0f241c] mb-2"
                  >
                    Email <span className="text-[#256348]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full h-11 px-4 rounded-md bg-[#f8fbf7] border border-[#c7d8cb] text-[14px] text-[#071b14] placeholder:text-[#66786f] focus:outline-none focus:border-[#256348] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mobile"
                  className="block text-[13px] font-semibold text-[#0f241c] mb-2"
                >
                  Mobile <span className="text-[#256348]">*</span>
                </label>

                <div ref={dropdownRef} className="relative">
                  <div className="flex items-center w-full h-11 rounded-md bg-[#f8fbf7] border border-[#c7d8cb] focus-within:border-[#256348] focus-within:bg-white transition-colors">
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((open) => !open)}
                      aria-haspopup="listbox"
                      aria-expanded={dropdownOpen}
                      aria-label="Select country code"
                      className="h-full px-3.5 inline-flex items-center gap-2 text-[14px] font-medium text-[#071b14] hover:bg-[#edf5ee] rounded-l-md border-r border-[#d5e3d8] transition-colors shrink-0 cursor-pointer"
                    >
                      <span className="px-1.5 py-0.5 rounded bg-[#e3efe6] text-[#174636] text-[11px] font-bold tracking-wide leading-none">
                        {formData.country.iso}
                      </span>
                      <span>{formData.country.code}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#3c5047] transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="98765 43210"
                      className="flex-1 h-full px-3.5 bg-transparent text-[14px] text-[#071b14] placeholder:text-[#66786f] focus:outline-none rounded-r-md"
                    />
                  </div>

                  {dropdownOpen && (
                    <div
                      role="listbox"
                      aria-label="Country codes"
                      className="absolute left-0 top-[calc(100%+6px)] z-30 w-72 rounded-lg bg-white border border-[#c7d8cb] shadow-[0_16px_40px_-10px_rgba(13,56,46,0.18)] overflow-hidden"
                    >
                      <div className="p-2 border-b border-[#edf3ee] bg-[#fafcfa]">
                        <div className="flex items-center gap-2 px-2.5 h-8 rounded-md bg-[#f2f6f3] border border-[#dce6de]">
                          <Search className="w-3.5 h-3.5 text-[#45584f] shrink-0" />
                          <input
                            type="text"
                            value={countrySearch}
                            onChange={(e) => setCountrySearch(e.target.value)}
                            placeholder="Search country or +code..."
                            autoFocus
                            className="w-full bg-transparent text-[12.5px] text-[#071b14] placeholder:text-[#66786f] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="max-h-56 overflow-y-auto py-1">
                        {filteredCountries.length === 0 ? (
                          <div className="px-3.5 py-3 text-[12.5px] text-[#45584f]">
                            No country found
                          </div>
                        ) : (
                          filteredCountries.map((item) => {
                            const selected =
                              item.iso === formData.country.iso &&
                              item.code === formData.country.code;
                            return (
                              <button
                                key={`${item.iso}-${item.code}`}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => handleSelectCountry(item)}
                                className={`w-full px-3.5 py-2 flex items-center justify-between text-left text-[13px] transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#e7f2ea] text-[#0d382e] font-semibold'
                                    : 'text-[#182b23] hover:bg-[#f3f8f4]'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <span className="w-7 text-center py-0.5 rounded bg-[#ebf4ed] text-[#174636] text-[11px] font-bold shrink-0">
                                    {item.iso}
                                  </span>
                                  <span className="truncate">{item.name}</span>
                                </span>
                                <span className="text-[12.5px] font-medium text-[#256348] ml-3 shrink-0">
                                  {item.code}
                                </span>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="query"
                  className="block text-[13px] font-semibold text-[#0f241c] mb-2"
                >
                  Query <span className="text-[#256348]">*</span>
                </label>
                <textarea
                  id="query"
                  name="query"
                  required
                  rows={4}
                  value={formData.query}
                  onChange={handleChange}
                  placeholder="Tell us what you need..."
                  className="w-full p-4 rounded-md bg-[#f8fbf7] border border-[#c7d8cb] text-[14px] text-[#071b14] placeholder:text-[#66786f] focus:outline-none focus:border-[#256348] focus:bg-white transition-colors resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  {submitted && (
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#286349]">
                      <Check className="w-4 h-4" />
                      Message sent. Our team will reach out shortly.
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#0d382e] hover:bg-[#144b3e] text-white text-[14px] font-medium px-7 py-3.5 rounded-md shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
