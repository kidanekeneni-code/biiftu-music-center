import React from 'react';
import { useStore } from '../context/StoreContext';
import { CENTER_INFO, MEDIA_ASSETS } from '../data/seed';
import { PageRoute } from '../types';

const FOOTER_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'courses', label: 'Courses' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'works', label: 'Works' },
  { id: 'contact', label: 'Contact' },
  { id: 'register', label: 'Register' },
  { id: 'signin', label: 'Sign In' },
];

export const Footer: React.FC = () => {
  const { setPage } = useStore();

  return (
    <footer className="bg-black border-t border-[#D4AF37]/25 text-[#E8DCC3]">
      <div className="max-w-6xl mx-auto px-6 py-14 flex flex-col items-center text-center">
        {/* Clean text navigation row */}
        <nav
          className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 mb-10"
          aria-label="Footer navigation"
        >
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => setPage(link.id)}
              className="text-xs tracking-[0.14em] uppercase text-[#A39B8E] hover:text-[#D4AF37] transition-colors whitespace-nowrap cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Centered still logo mark */}
        <div className="w-20 h-20 border border-[#D4AF37]/40 bg-black overflow-hidden mb-5">
          <img
            src={MEDIA_ASSETS.logoImage}
            alt="Biiftu Music Center emblem"
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
        </div>

        <h2 className="font-serif text-2xl md:text-3xl tracking-[0.12em] uppercase text-[#F5F2EB]">
          {CENTER_INFO.name}
        </h2>
        <p className="mt-2 text-sm text-[#A39B8E]">{CENTER_INFO.location}</p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#E8DCC3]/80">
          <span>Phone: {CENTER_INFO.phone}</span>
          <span aria-hidden="true" className="text-[#D4AF37]/50">
            ·
          </span>
          <span>Email: {CENTER_INFO.email}</span>
        </div>

        <div className="w-full max-w-4xl h-[1px] bg-[#D4AF37]/15 my-9" />

        <div className="w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A39B8E]">
          <span>© 2026 {CENTER_INFO.name}. All rights reserved.</span>
          <span>Dembi Dollo, Oromia, Ethiopia · Demo Preview Mode</span>
        </div>
      </div>
    </footer>
  );
};
