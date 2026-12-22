import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CAMPAIGN_CONFIG } from '../config/campaignConfig';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Campaign', href: '#campaign' },
  { label: 'Our Impact', href: '#impact' },
  { label: 'Get Involved', href: '#volunteer' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#163A5F]/10 shadow-[0_2px_18px_-10px_rgba(22,58,95,0.18)]'
          : 'bg-[#FFF9F0]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark and single-line organization name */}
        <a
          href="#home"
          className="inline-flex items-center gap-2 text-[#163A5F] font-semibold text-base sm:text-[17px] tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163A5F] rounded-md"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <BrandMark variant="navbar" />
          <span>{CAMPAIGN_CONFIG.organizationName}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#1A2B3C]/80 hover:text-[#163A5F] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:scale-x-0 after:origin-left after:bg-[#5AA9E6] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163A5F] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#support"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#163A5F] text-white text-sm font-semibold hover:bg-[#0F2944] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 shadow-[0_8px_20px_-10px_rgba(22,58,95,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5AA9E6]"
          >
            Support a Child
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#163A5F] hover:bg-[#163A5F]/6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A5F]"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-b border-[#163A5F]/10 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="max-w-[1200px] mx-auto px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 rounded-xl text-[15px] font-medium text-[#1A2B3C] hover:bg-[#FFF9F0] hover:text-[#163A5F] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#163A5F]/10 sm:hidden">
              <a
                href="#support"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center min-h-[46px] px-5 rounded-full bg-[#163A5F] text-white text-[15px] font-semibold hover:bg-[#0F2944] transition-colors"
              >
                Support a Child
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
