import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MEDIA_ASSETS } from '../data/seed';
import { PageRoute } from '../types';

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'courses', label: 'Courses' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'works', label: 'Works' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const { page, setPage, currentUser } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = (target: PageRoute) => {
    setPage(target);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo & Single-Line Wordmark */}
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
          aria-label="Biiftu Music Center Home"
        >
          <span className="w-10 h-10 overflow-hidden border border-[#D4AF37]/35 bg-black flex items-center justify-center shrink-0">
            <img
              src={MEDIA_ASSETS.logoImage}
              alt="Biiftu Music Center logo"
              className="w-full h-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-serif text-xl md:text-2xl tracking-wide text-[#F5F2EB] group-hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">
            Biiftu Music Center
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`relative py-1 text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#D4AF37]'
                    : 'text-[#E8DCC3]/80 hover:text-[#F5F2EB]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-1 h-[1px] bg-[#D4AF37]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden lg:flex items-center shrink-0">
          {currentUser ? (
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="px-5 py-2 text-xs tracking-[0.14em] uppercase border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {currentUser.role === 'admin'
                ? 'Admin Dashboard'
                : currentUser.role === 'teacher'
                ? 'Teacher Dashboard'
                : 'My Dashboard'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNavigate('signin')}
              className="px-5 py-2 text-xs tracking-[0.14em] uppercase border border-[#D4AF37]/70 text-[#E8DCC3] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2.5 text-[#E8DCC3] hover:text-[#D4AF37] border border-[#D4AF37]/30 cursor-pointer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-t border-[#D4AF37]/20 px-6 py-5 space-y-2">
          {NAV_ITEMS.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-left py-2.5 text-sm tracking-wide border-b border-white/5 ${
                  active ? 'text-[#D4AF37]' : 'text-[#E8DCC3]/85 hover:text-[#F5F2EB]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 flex flex-col gap-2.5">
            {currentUser ? (
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className="w-full py-2.5 text-xs tracking-[0.14em] uppercase border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                Open Dashboard
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleNavigate('signin')}
                  className="w-full py-2.5 text-xs tracking-[0.14em] uppercase border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('register')}
                  className="w-full py-2.5 text-xs tracking-[0.14em] uppercase bg-[#D4AF37] text-black font-medium hover:bg-[#E5C96E] transition-colors"
                >
                  Register for a Course
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
