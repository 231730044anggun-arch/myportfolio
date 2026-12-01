import React, { memo, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { navLinks } from '../data/portfolioData';

function Navbar() {
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the visible section with the largest intersection ratio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <nav
        aria-label="Navigasi Utama"
        className="pointer-events-auto mx-auto max-w-3xl rounded-full bg-white/80 backdrop-blur-[8px] border border-white/85 shadow-md px-3 sm:px-4 py-2 flex items-center justify-between gap-2"
      >
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="flex items-center gap-2 pl-1 pr-2 group"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FDEBF3] to-[#F4B8D0] border border-[#D86FA3]/40 flex items-center justify-center text-[#2F4F38] font-serif italic font-semibold text-sm shadow-xs transition-transform duration-200 group-hover:scale-105">
            A
          </span>
          <span className="font-serif italic font-semibold text-[#2F4F38] text-sm sm:text-base tracking-tight">
            Anggun<span className="text-[#D86FA3]">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-[#2F4F38]'
                      : 'text-[#3A3D39]/75 hover:text-[#D86FA3]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#FDEBF3] border border-[#F4B8D0]/70 -z-10"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Quick Contact CTA (Desktop) & Mobile Menu Button */}
        <div className="flex items-center gap-1.5">
          <a
            href="#footer"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('footer');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#2F4F38] text-[#FAF8F2] px-3.5 py-1.5 text-xs font-semibold hover:bg-[#D86FA3] transition-colors duration-200"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kontak</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="md:hidden w-8 h-8 rounded-full bg-[#FDEBF3]/90 text-[#2F4F38] flex items-center justify-center border border-[#F4B8D0]/60"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="pointer-events-auto md:hidden mx-auto mt-2 max-w-xs rounded-2xl bg-white/95 border border-white/90 shadow-lg p-2.5 flex flex-col gap-1"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FDEBF3] text-[#2F4F38] border border-[#F4B8D0]/60'
                      : 'text-[#3A3D39] hover:bg-[#FAF8F2]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default memo(Navbar);
