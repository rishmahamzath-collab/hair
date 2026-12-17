import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#421912] text-[#FAF5EE]">
      <div className="mx-auto max-w-[1380px] px-6 pb-12 pt-14 lg:px-12">
        {/* Top Social & Legal Links Row */}
        <div className="flex flex-col justify-between gap-6 text-xs sm:flex-row">
          <div className="space-y-2">
            <a href="#instagram" onClick={(e) => e.preventDefault()} className="block hover:underline">
              Instagram
            </a>
            <a href="#facebook" onClick={(e) => e.preventDefault()} className="block hover:underline">
              Facebook
            </a>
          </div>
          <div className="space-y-2 sm:text-right">
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="block hover:underline">
              Privacy Policy
            </a>
            <a href="#terms" onClick={(e) => e.preventDefault()} className="block hover:underline">
              Terms &amp; Conditions
            </a>
            <a href="#accessibility" onClick={(e) => e.preventDefault()} className="block hover:underline">
              Accessibility Statement
            </a>
            <a href="#refund" onClick={(e) => e.preventDefault()} className="block hover:underline">
              Refund Policy
            </a>
          </div>
        </div>

        {/* Center Hours, Oversized Wordmark, Contact */}
        <div className="mt-10 text-center">
          <div className="space-y-1 text-xs text-[#FAF5EE]/90">
            <p>Tues - Fri: 9am - 7pm</p>
            <p>Sat: 9am - 5pm</p>
            <p>Sun - Mon: Closed</p>
          </div>

          <div className="my-6 font-serif text-5xl font-normal tracking-tight sm:text-7xl lg:text-[92px]">
            Miroir Chic
          </div>

          <div className="space-y-1 text-xs text-[#FAF5EE]/90">
            <p className="underline">info@mysite.com</p>
            <p>123-456-7890</p>
            <p>500 Terry Francine Street, San Francisco, CA 94158</p>
          </div>

          <p className="mt-14 text-[11px] text-[#FAF5EE]/70">
            © 2035 by Miroir Chic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
