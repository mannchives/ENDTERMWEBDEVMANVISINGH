import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/table33Data';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Menus', href: '#menus' },
  { label: 'Events', href: '#events' },
  { label: 'Pre-Order', href: '#pre-order' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FDF5CC]/92 backdrop-blur-md border-b border-[#624837]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="flex items-center gap-3 text-[#24160E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D24A24] rounded-sm"
        >
          <SafeImage
            src={BRAND_ASSETS.logo}
            alt="Table 33 official logo"
            fallbackTitle="33"
            className="w-10 h-10 rounded-xl object-cover border border-[#D24A24]/30 shadow-xs"
          />
          <span className="font-display text-xl font-semibold tracking-tight">Table 33</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#624837]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#24160E] border-b-2 border-transparent hover:border-[#D24A24] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="px-5 py-2.5 text-sm font-semibold text-[#FFFDF4] bg-[#D24A24] hover:bg-[#B83C19] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24160E] shadow-xs"
          >
            Book a Seat
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#24160E] hover:bg-[#F7E391]/70 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#624837]/15 bg-[#FDF5CC] px-4 py-3 flex flex-wrap gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#24160E] py-1.5 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
