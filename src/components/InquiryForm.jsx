import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Check, ChevronDown, Loader2, Search } from 'lucide-react';
import { supabase } from '../lib/supabase';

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

export function InquiryForm({
  idPrefix = 'form',
  source = 'contact',
  submitLabel = 'Send Message',
  successMessage = 'Thank you! Our team will reach out shortly.',
  autoFocusName = false,
  className = '',
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    country: COUNTRY_CODES[0],
    mobile: '',
    query: '',
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const dropdownRef = useRef(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (autoFocusName) {
      nameInputRef.current?.focus();
    }
  }, [autoFocusName]);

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
    if (errorMessage) setErrorMessage('');
  };

  const handleSelectCountry = (country) => {
    setFormData((prev) => ({ ...prev, country }));
    setDropdownOpen(false);
    setCountrySearch('');
    if (submitted) setSubmitted(false);
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!supabase) {
      setErrorMessage('Database configuration is missing. Please check Supabase environment variables.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');
    setSubmitted(false);

    const payload = {
      source,
      full_name: formData.fullName.trim(),
      company_name: formData.companyName.trim(),
      email: formData.email.trim(),
      country_code: formData.country.code,
      mobile: formData.mobile.trim(),
      query: formData.query.trim(),
    };

    const dbPromise = supabase.from('contact_submissions').insert([payload]);

    const emailPromise = fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).then(async (res) => {
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Email service failed');
      }
      return data;
    });

    const [dbResult, emailResult] = await Promise.allSettled([dbPromise, emailPromise]);

    setSubmitting(false);

    if (dbResult.status === 'rejected') {
      setErrorMessage('Could not submit right now. Please try again.');
      return;
    }

    if (dbResult.value.error) {
      setErrorMessage(
        dbResult.value.error.message || 'Could not submit right now. Please try again.'
      );
      return;
    }

    if (emailResult.status === 'rejected') {
      setErrorMessage(
        `Saved in database, but email failed: ${emailResult.reason?.message || 'Check SMTP configuration.'}`
      );
      return;
    }

    setSubmitted(true);
    setFormData((prev) => ({
      ...prev,
      fullName: '',
      companyName: '',
      email: '',
      mobile: '',
      query: '',
    }));
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-5 ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-fullName`}
            className="block text-[13px] font-semibold text-[#0a0a0a] mb-2"
          >
            Full Name <span className="text-[#16a34a]">*</span>
          </label>
          <input
            ref={nameInputRef}
            id={`${idPrefix}-fullName`}
            name="fullName"
            type="text"
            required
            disabled={submitting}
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full h-11 px-4 rounded-md bg-[#fafafa] border border-[#d4d4d8] text-[14px] text-[#0a0a0a] placeholder:text-[#71717a] focus:outline-none focus:border-[#22c55e] focus:bg-white transition-colors disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-companyName`}
            className="block text-[13px] font-semibold text-[#0a0a0a] mb-2"
          >
            Company Name <span className="text-[#16a34a]">*</span>
          </label>
          <input
            id={`${idPrefix}-companyName`}
            name="companyName"
            type="text"
            required
            disabled={submitting}
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Enter your company name"
            className="w-full h-11 px-4 rounded-md bg-[#fafafa] border border-[#d4d4d8] text-[14px] text-[#0a0a0a] placeholder:text-[#71717a] focus:outline-none focus:border-[#22c55e] focus:bg-white transition-colors disabled:opacity-60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-[13px] font-semibold text-[#0a0a0a] mb-2"
          >
            Email <span className="text-[#16a34a]">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            disabled={submitting}
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="w-full h-11 px-4 rounded-md bg-[#fafafa] border border-[#d4d4d8] text-[14px] text-[#0a0a0a] placeholder:text-[#71717a] focus:outline-none focus:border-[#22c55e] focus:bg-white transition-colors disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-mobile`}
            className="block text-[13px] font-semibold text-[#0a0a0a] mb-2"
          >
            Mobile <span className="text-[#16a34a]">*</span>
          </label>

          <div ref={dropdownRef} className="relative">
            <div className="flex items-center w-full h-11 rounded-md bg-[#fafafa] border border-[#d4d4d8] focus-within:border-[#22c55e] focus-within:bg-white transition-colors">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setDropdownOpen((open) => !open)}
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                aria-label="Select country code"
                className="h-full px-2.5 sm:px-3.5 inline-flex items-center gap-1.5 sm:gap-2 text-[13.5px] sm:text-[14px] font-medium text-[#0a0a0a] hover:bg-[#f4f4f5] rounded-l-md border-r border-[#e4e4e7] transition-colors shrink-0 cursor-pointer disabled:opacity-60"
              >
                <span className="px-1.5 py-0.5 rounded bg-[#0a0a0a] text-[#22c55e] text-[10.5px] sm:text-[11px] font-bold tracking-wide leading-none">
                  {formData.country.iso}
                </span>
                <span>{formData.country.code}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#52525b] transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              <input
                id={`${idPrefix}-mobile`}
                name="mobile"
                type="tel"
                required
                disabled={submitting}
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                className="flex-1 min-w-0 h-full px-3 sm:px-3.5 bg-transparent text-[14px] text-[#0a0a0a] placeholder:text-[#71717a] focus:outline-none rounded-r-md disabled:opacity-60"
              />
            </div>

            {dropdownOpen && (
              <div
                role="listbox"
                aria-label="Country codes"
                className="absolute left-0 top-[calc(100%+6px)] z-30 w-full sm:w-72 rounded-lg bg-white border border-[#d4d4d8] shadow-[0_16px_40px_-10px_rgba(10,10,10,0.18)] overflow-hidden"
              >
                <div className="p-2 border-b border-[#f0f0f2] bg-[#fafafa]">
                  <div className="flex items-center gap-2 px-2.5 h-8 rounded-md bg-white border border-[#e4e4e7]">
                    <Search className="w-3.5 h-3.5 text-[#52525b] shrink-0" />
                    <input
                      type="text"
                      value={countrySearch}
                      onChange={(e) => setCountrySearch(e.target.value)}
                      placeholder="Search country or +code..."
                      autoFocus
                      className="w-full bg-transparent text-[12.5px] text-[#0a0a0a] placeholder:text-[#71717a] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="max-h-52 overflow-y-auto py-1">
                  {filteredCountries.length === 0 ? (
                    <div className="px-3.5 py-3 text-[12.5px] text-[#52525b]">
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
                          className={`w-full px-3.5 py-2 flex items-center justify-between text-left text-[13px] transition-colors cursor-pointer ${selected
                              ? 'bg-[#f0fdf4] text-[#0a0a0a] font-semibold'
                              : 'text-[#27272a] hover:bg-[#f4f4f5]'
                            }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="w-7 text-center py-0.5 rounded bg-[#0a0a0a] text-[#22c55e] text-[10.5px] font-bold shrink-0">
                              {item.iso}
                            </span>
                            <span className="truncate">{item.name}</span>
                          </span>
                          <span className="text-[12.5px] font-semibold text-[#16a34a] ml-3 shrink-0">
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
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-query`}
          className="block text-[13px] font-semibold text-[#0a0a0a] mb-2"
        >
          Message <span className="text-[#16a34a]">*</span>
        </label>
        <textarea
          id={`${idPrefix}-query`}
          name="query"
          required
          rows={4}
          disabled={submitting}
          value={formData.query}
          onChange={handleChange}
          placeholder="Please share details about your company and EPR compliance requirements..."
          className="w-full p-4 rounded-md bg-[#fafafa] border border-[#d4d4d8] text-[14px] text-[#0a0a0a] placeholder:text-[#71717a] focus:outline-none focus:border-[#22c55e] focus:bg-white transition-colors resize-none disabled:opacity-60"
        />
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4 pt-1">
        <div className="min-h-[20px]">
          {submitted && (
            <span className="inline-flex items-start gap-1.5 text-[13px] font-semibold text-[#16a34a]">
              <Check className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </span>
          )}
          {errorMessage && (
            <span className="inline-flex items-start gap-1.5 text-[13px] font-medium text-red-600">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0a0a0a] hover:bg-[#1a1a1a] disabled:opacity-65 text-white text-[14px] font-semibold px-7 py-3.5 rounded-md shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed group shrink-0"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 text-[#22c55e] animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>{submitLabel}</span>
              <ArrowRight className="w-4 h-4 text-[#22c55e] transition-transform duration-200 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
