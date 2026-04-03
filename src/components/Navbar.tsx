"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5 bg-transparent'}`}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Use an inner glass wrapper when scrolled to avoid changing the nav width (prevents hairline borders) */}
        <div className={scrolled ? 'glass-card w-full rounded-2xl px-4 py-2 flex items-center justify-between' : 'w-full flex items-center justify-between'}>
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#c9a97a] to-[#a8825a] flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-semibold">B</span>
            </div>
            <span className="text-[#3a3530] font-medium text-sm tracking-wide">
              BudgetBuddy
            </span>
          </div>

          {/* CTA */}
          <a
            href="#waitlist"
            className="text-sm font-medium px-4 py-2 rounded-xl bg-[#c9a97a]/15 text-[#a8825a] hover:bg-[#c9a97a]/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            Rani pristup →
          </a>
        </div>
      </div>
    </nav>
  );
}
