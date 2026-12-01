import React, { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  Mail,
  MapPin,
  Copy,
  Check,
  ExternalLink,
  Camera,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import {
  BotanicalHeaderTrim,
  CoquetteRibbonSVG,
  PinkLilySVG,
  SparkleSVG,
  FloralTileDivider,
  InstagramIcon,
} from './BotanicalSVGs';

const springTransition = { type: 'spring', stiffness: 260, damping: 24 };

const contactIcons = {
  whatsapp: MessageCircle,
  email: Mail,
  instagram: InstagramIcon,
  location: MapPin,
};

function HeroSection() {
  const [toastMsg, setToastMsg] = useState('');

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMsg(`${label} berhasil disalin: ${text}`);
      setTimeout(() => setToastMsg(''), 2600);
    } catch {
      setToastMsg(`${label}: ${text}`);
      setTimeout(() => setToastMsg(''), 2600);
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#FDEBF3_0%,#FAF8F2_55%,#EEF4EA_100%)]"
    >
      {/* Top Botanical Trim */}
      <BotanicalHeaderTrim />

      {/* Copy-to-Clipboard Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={springTransition}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#2F4F38] text-[#FAF8F2] px-4 py-2.5 text-xs sm:text-sm font-medium shadow-lg border border-white/20"
          >
            <Check className="w-4 h-4 text-[#F4B8D0] shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Coquette Oval Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={springTransition}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="group relative w-64 sm:w-72 md:w-80 flex items-center justify-center py-6">
              {/* Top Coquette Ribbon Bow */}
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-20 pointer-events-none transition-transform duration-200 group-hover:scale-105">
                <CoquetteRibbonSVG className="w-24 h-16 drop-shadow-xs" />
              </div>

              {/* Static Sparkle Accents (hover micro-interaction, zero idle animation) */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-4 z-20 pointer-events-none transition-transform duration-200 group-hover:scale-110"
              >
                <SparkleSVG className="w-5 h-5" color="#D86FA3" />
              </div>
              <div
                aria-hidden="true"
                className="absolute top-12 right-3 z-20 pointer-events-none transition-transform duration-200 group-hover:scale-110"
              >
                <SparkleSVG className="w-6 h-6" color="#F4B8D0" />
              </div>
              <div
                aria-hidden="true"
                className="absolute bottom-20 left-1 z-20 pointer-events-none transition-transform duration-200 group-hover:scale-110"
              >
                <SparkleSVG className="w-4 h-4" color="#9BB58E" />
              </div>

              {/* Ornate Scalloped Coquette Oval Frame */}
              <div className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-[999px] p-2.5 bg-gradient-to-b from-[#FDEBF3] via-[#F4B8D0]/80 to-[#DCE8D5] shadow-lg border-2 border-white">
                <div className="w-full h-full rounded-[999px] overflow-hidden border-[3px] border-dashed border-[#D86FA3]/55 bg-[#FAF8F2] relative flex items-center justify-center">
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt={profile.name}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    /* Clean Aesthetic Placeholder Avatar ("Foto Anggun") */
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#FDEBF3_0%,#FAF8F2_65%,#DCE8D5_100%)] px-4 text-center">
                      <div className="w-24 h-24 rounded-full bg-white/85 border-2 border-[#F4B8D0] flex items-center justify-center shadow-sm mb-3">
                        <svg
                          viewBox="0 0 80 80"
                          className="w-16 h-16"
                          aria-hidden="true"
                        >
                          <circle cx="40" cy="30" r="14" fill="#F4B8D0" fillOpacity="0.65" />
                          <path
                            d="M16 66 C16 50 64 50 64 66"
                            fill="#9BB58E"
                            fillOpacity="0.55"
                          />
                        </svg>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#F4B8D0]/80 px-3 py-1 text-xs font-semibold text-[#2F4F38] shadow-xs">
                        <Camera className="w-3.5 h-3.5 text-[#D86FA3]" />
                        {profile.photoLabel}
                      </span>
                      <span className="mt-1.5 text-[11px] text-[#3A3D39]/65 font-serif italic">
                        Siap diganti di portfolioData.js
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Floral Lily Corners at Bottom Left & Right */}
              <div className="absolute -bottom-2 -left-3 z-20 pointer-events-none -rotate-12">
                <PinkLilySVG className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-sm" />
              </div>
              <div className="absolute -bottom-1 -right-3 z-20 pointer-events-none rotate-12 scale-x-[-1]">
                <PinkLilySVG className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-sm" />
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Calligraphy Greeting & Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ ...springTransition, delay: 0.08 }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <h1 className="font-script text-6xl sm:text-7xl md:text-8xl text-[#2F4F38] leading-none tracking-wide mb-2">
              {profile.greeting}
            </h1>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-[#2F4F38] mb-4">
              {profile.name}
            </h2>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#3A3D39] text-justify max-w-2xl mx-auto lg:mx-0">
              {profile.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Contact Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ ...springTransition, delay: 0.14 }}
          className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {profile.contacts.map((contact) => {
            const Icon = contactIcons[contact.id] || MapPin;
            return (
              <div
                key={contact.id}
                className="group inline-flex items-center rounded-full bg-white/80 border border-[#F4B8D0]/70 shadow-xs hover:border-[#D86FA3] transition-colors duration-200 overflow-hidden"
              >
                <a
                  href={contact.href}
                  target={contact.id === 'email' ? undefined : '_blank'}
                  rel={contact.id === 'email' ? undefined : 'noreferrer'}
                  className="inline-flex items-center gap-2 pl-3.5 pr-2.5 py-2 text-xs sm:text-sm font-medium text-[#2F4F38] hover:text-[#D86FA3] transition-colors"
                  title={contact.actionLabel}
                >
                  <Icon className="w-4 h-4 text-[#D86FA3] shrink-0" />
                  <span>{contact.value}</span>
                  <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(contact.copyText, contact.label)}
                  aria-label={`Salin ${contact.label}`}
                  title={`Salin ${contact.label}`}
                  className="px-3 py-2 border-l border-[#F4B8D0]/50 text-[#3A3D39]/70 hover:bg-[#FDEBF3] hover:text-[#2F4F38] transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Decorative Horizontal Floral Ceramic Tile Divider */}
      <FloralTileDivider />
    </section>
  );
}

export default memo(HeroSection);
