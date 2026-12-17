import React, { useState } from 'react';
import { User, ShoppingBag, Menu, X } from 'lucide-react';

const NAV_ITEMS = ['Home', 'About', 'Services', 'Contact'];

export default function Navbar({ activePage, onNavigate, onOpenBooking, onOpenLogin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#FAF5EE]/10 bg-[#421912] text-[#FAF5EE]">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-4 lg:px-12">
        {/* Left Navigation Links */}
        <nav className="hidden items-center gap-7 text-[14px] tracking-wide md:flex">
          {NAV_ITEMS.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handleNavClick(page)}
              className={`pb-0.5 transition ${
                activePage === page
                  ? 'border-b border-[#FAF5EE] text-[#FAF5EE]'
                  : 'text-[#FAF5EE]/80 hover:text-[#FAF5EE]'
              }`}
            >
              {page}
            </button>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded p-1.5 text-[#FAF5EE] md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Center Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('Home')}
          className="font-serif text-[26px] tracking-tight text-[#FAF5EE] sm:text-[28px]"
        >
          Miroir Chic
        </button>

        {/* Right Utility & Booking CTA */}
        <div className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={onOpenLogin}
            className="hidden items-center gap-2 text-sm text-[#FAF5EE]/90 transition hover:text-white sm:flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF5EE] text-[#421912]">
              <User className="h-4 w-4" />
            </span>
            <span>Log In</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking("Women's Cut & Style")}
            aria-label="Appointments Bag"
            className="hidden h-7 w-7 items-center justify-center rounded-full bg-[#FAF5EE]/15 text-[#FAF5EE] transition hover:bg-[#FAF5EE]/25 sm:flex"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking("Women's Cut & Style")}
            className="rounded-full border border-[#FAF5EE]/80 px-5 py-2 text-xs font-medium tracking-wide text-[#FAF5EE] transition hover:bg-[#FAF5EE] hover:text-[#421912] sm:px-6 sm:py-2.5 sm:text-[13px]"
          >
            Book My Session
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#FAF5EE]/15 bg-[#421912] px-6 py-5 md:hidden">
          <div className="flex flex-col space-y-3.5 text-base">
            {NAV_ITEMS.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => handleNavClick(page)}
                className={`py-1 text-left ${
                  activePage === page ? 'font-medium text-white underline' : 'text-[#FAF5EE]/80'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="pt-2 text-left text-sm text-[#FAF5EE]/80"
            >
              Client Log In →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
