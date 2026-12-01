import React, { memo } from 'react';
import { MessageCircle, Mail, ArrowUp, MapPin } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { PinkLilySVG, SparkleSVG, InstagramIcon } from './BotanicalSVGs';

function Footer() {
  const whatsapp = profile.contacts.find((c) => c.id === 'whatsapp');
  const email = profile.contacts.find((c) => c.id === 'email');
  const instagram = profile.contacts.find((c) => c.id === 'instagram');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="cv-auto relative overflow-hidden border-t border-[#9BB58E]/35 bg-[radial-gradient(ellipse_at_bottom,#FDEBF3_0%,#FAF8F2_65%,#EEF4EA_100%)] pt-14 pb-10 px-5 sm:px-8"
    >
      {/* Subtle Floral Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -left-5 opacity-75 rotate-12"
      >
        <PinkLilySVG className="w-28 h-28 sm:w-36 sm:h-36" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -right-5 opacity-75 -rotate-12 scale-x-[-1]"
      >
        <PinkLilySVG className="w-28 h-28 sm:w-36 sm:h-36" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center justify-center gap-2 mb-2">
          <SparkleSVG className="w-4 h-4" color="#D86FA3" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#2F4F38]">
            Mari Berkolaborasi
          </span>
          <SparkleSVG className="w-4 h-4" color="#D86FA3" />
        </div>

        <h2 className="font-script text-5xl sm:text-6xl text-[#2F4F38] mb-2">
          Thank You!
        </h2>
        <p className="font-serif italic text-base sm:text-lg text-[#3A3D39]/85 max-w-lg mx-auto mb-7">
          Terbuka untuk diskusi proyek AI/NLP, pengembangan Web, kolaborasi UI/UX, maupun riset teknologi.
        </p>

        {/* Quick Contact CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {whatsapp && (
            <a
              href={whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#2F4F38] text-[#FAF8F2] px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-[#D86FA3] transition-colors duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp ({whatsapp.value})</span>
            </a>
          )}
          {email && (
            <a
              href={email.href}
              className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#F4B8D0] text-[#2F4F38] px-5 py-2.5 text-sm font-semibold shadow-xs hover:border-[#D86FA3] hover:text-[#D86FA3] transition-colors duration-200"
            >
              <Mail className="w-4 h-4 text-[#D86FA3]" />
              <span>{email.value}</span>
            </a>
          )}
          {instagram && (
            <a
              href={instagram.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#F4B8D0] text-[#2F4F38] px-5 py-2.5 text-sm font-semibold shadow-xs hover:border-[#D86FA3] hover:text-[#D86FA3] transition-colors duration-200"
            >
              <InstagramIcon className="w-4 h-4 text-[#D86FA3]" />
              <span>{instagram.value}</span>
            </a>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-[#9BB58E]/30 text-xs text-[#3A3D39]/80">
          <p className="font-medium">
            &copy; 2026 {profile.name}
          </p>
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#D86FA3]" />
            <span>Serang, Banten • UIN SMH Banten</span>
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-[#9BB58E]/45 px-3 py-1.5 font-semibold text-[#2F4F38] hover:bg-[#FDEBF3] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Ke Atas</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
