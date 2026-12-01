import React, { memo, useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Trophy,
  BadgeCheck,
  Calendar,
  Sparkles,
  Camera,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Compass,
} from 'lucide-react';
import {
  experiences,
  achievementsAndCerts,
  documentationBoards,
} from '../data/portfolioData';
import { PinkLilySVG, FloralTileDivider } from './BotanicalSVGs';

const springTransition = { type: 'spring', stiffness: 260, damping: 24 };

/**
 * Compact tactile "Dokumentasi (N)" pill trigger button
 */
function DocTriggerButton({ boardKey, onOpen }) {
  const board = documentationBoards[boardKey];
  const count = board?.photos?.length ?? 0;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpen(boardKey);
      }}
      className="inline-flex items-center gap-1.5 rounded-full bg-[#FDEBF3] hover:bg-[#D86FA3] text-[#2F4F38] hover:text-white border border-[#F4B8D0] hover:border-[#D86FA3] px-3 py-1 text-[11px] font-semibold shadow-xs transition-colors duration-200 cursor-pointer"
    >
      <Camera className="w-3.5 h-3.5 shrink-0" />
      <span>Dokumentasi ({count})</span>
    </button>
  );
}

/**
 * Level 1 (Dusty-Rose Editorial Spotlight Grid) + Level 2 (Full-Size Zoom Lightbox)
 * Mounted ONLY when activeBoardKey is non-null so zero modal images load on initial render.
 */
function DocumentationModal({ boardKey, onClose }) {
  const board = documentationBoards[boardKey];
  const photos = board?.photos ?? [];
  const [zoomIndex, setZoomIndex] = useState(null);

  const zoomedPhoto = zoomIndex !== null ? photos[zoomIndex] ?? null : null;

  // Lock body scroll cleanly while modal is open and restore on close
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handlePrevZoom = useCallback(() => {
    if (photos.length === 0) return;
    setZoomIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const handleNextZoom = useCallback(() => {
    if (photos.length === 0) return;
    setZoomIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  // Two-level Escape & Arrow key handling
  useEffect(() => {
    const onKeyDown = (e) => {
      if (zoomIndex !== null) {
        if (e.key === 'Escape') {
          e.stopPropagation();
          setZoomIndex(null);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrevZoom();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNextZoom();
        }
        return;
      }

      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomIndex, handlePrevZoom, handleNextZoom, onClose]);

  if (!board) return null;

  return (
    <>
      {/* LEVEL 1 POP-UP: Dusty-Rose Editorial Spotlight Grid */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={board.boardTitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2A2026]/65 backdrop-blur-[6px]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={springTransition}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-[#A85A72] border border-[#F4B8D0]/45 max-w-4xl w-full max-h-[88vh] overflow-y-auto rounded-2xl p-5 sm:p-7 shadow-2xl"
        >
          {/* Editorial Header */}
          <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#FAF8F2]/25">
            <div>
              <h3 className="font-sans text-sm sm:text-lg font-extrabold uppercase tracking-wider text-[#FAF8F2]">
                {board.boardTitle}
              </h3>
              <p className="mt-0.5 text-xs text-[#FDEBF3]/90 font-medium">
                {photos.length} foto dokumentasi • Klik foto untuk melihat ukuran penuh
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup papan dokumentasi"
              title="Tutup (Esc)"
              className="w-9 h-9 rounded-full bg-[#FAF8F2] text-[#2F4F38] hover:bg-[#FDEBF3] hover:text-[#A85A72] flex items-center justify-center shrink-0 shadow-sm transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Numbered Editorial Contact Sheet Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setZoomIndex(idx)}
                className="group bg-[#FAF8F2] p-3 rounded-lg flex flex-col justify-between text-left cursor-zoom-in transition-transform duration-200 hover:-translate-y-1 shadow-sm border border-white"
              >
                {/* Top Row: Index Number + Subtle Category Tag */}
                <div className="w-full flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono font-bold text-[#A85A72]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-full bg-[#FDEBF3] border border-[#F4B8D0]/70 px-2 py-0.5 text-[10px] font-semibold text-[#2F4F38]">
                    {photo.tag || board.categoryTag}
                  </span>
                </div>

                {/* STRICT NO-CROP PHOTO */}
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto max-h-56 object-contain mx-auto my-2 rounded-sm"
                />

                {/* Bottom Row: Clean Wrapped Caption + Tiny Zoom Hint */}
                <div className="w-full flex items-start justify-between gap-2 pt-1.5 border-t border-[#9BB58E]/20">
                  <span className="text-[11px] font-medium text-[#3A3D39] leading-snug break-words">
                    {photo.caption}
                  </span>
                  <ZoomIn className="w-3.5 h-3.5 text-[#A85A72] opacity-60 group-hover:opacity-100 shrink-0 mt-0.5 transition-opacity" />
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* LEVEL 2 POP-UP: Full-Size Zoom Lightbox (z-[60]) */}
      <AnimatePresence>
        {zoomedPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedPhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setZoomIndex(null)}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-4 sm:p-6 bg-black/85"
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomIndex(null);
              }}
              aria-label="Tutup tampilan penuh"
              title="Tutup (Esc)"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-[#FAF8F2] text-[#2F4F38] hover:bg-[#FDEBF3] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Enlarged Original Uncropped Image */}
            <motion.div
              key={zoomedPhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={springTransition}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center max-w-full"
            >
              <img
                src={zoomedPhoto.src}
                alt={zoomedPhoto.caption}
                loading="eager"
                decoding="async"
                className="max-w-[92vw] max-h-[82vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
              />

              {/* Caption & Prev/Next Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-5 rounded-full bg-[#FAF8F2]/95 border border-white px-4 py-2 shadow-xl">
                <button
                  type="button"
                  onClick={handlePrevZoom}
                  aria-label="Foto sebelumnya"
                  className="w-8 h-8 rounded-full bg-[#FDEBF3] text-[#2F4F38] hover:bg-[#D86FA3] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="text-center max-w-[58vw] sm:max-w-md">
                  <span className="text-[11px] font-mono font-bold text-[#A85A72] mr-2">
                    {zoomIndex + 1} / {photos.length}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#2F4F38]">
                    {zoomedPhoto.caption}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleNextZoom}
                  aria-label="Foto berikutnya"
                  className="w-8 h-8 rounded-full bg-[#FDEBF3] text-[#2F4F38] hover:bg-[#D86FA3] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NotebookSection() {
  const [expandedId, setExpandedId] = useState(experiences[0]?.id ?? null);
  const [activeBoardKey, setActiveBoardKey] = useState(null);

  const toggleExperience = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="journey" className="cv-auto relative bg-[#FAF8F2] overflow-hidden">
      <FloralTileDivider />

      <div className="relative py-16 sm:py-24 px-4 sm:px-8">
        {/* Soft Background Radial Blush */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_25%,rgba(244,184,208,0.28)_0%,transparent_50%),radial-gradient(circle_at_15%_75%,rgba(220,232,213,0.45)_0%,transparent_50%)]"
        />

        <div className="relative mx-auto max-w-6xl">
          {/* Section Headings Above Open Notebook */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={springTransition}
            className="text-center mb-10 sm:mb-12"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-[#9BB58E]/45 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#2F4F38] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D86FA3]" />
              <span>Scrapbook Journal</span>
            </span>
            <h2 className="text-3xl sm:text-5xl text-[#2F4F38] font-serif font-semibold">
              <span className="font-script text-5xl sm:text-6xl text-[#2F4F38] font-normal">
                Experiences
              </span>{' '}
              <span className="text-[#D86FA3] italic text-2xl sm:text-3xl">
                &amp;
              </span>{' '}
              <span className="font-script text-5xl sm:text-6xl text-[#D86FA3] font-normal">
                Achievements
              </span>
            </h2>
          </motion.div>

          {/* Decorative Lily Peeking Behind Notebook Top-Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-14 -right-6 z-0 rotate-12 opacity-90"
          >
            <PinkLilySVG className="w-40 h-40" />
          </div>

          {/* Open Hardcover Notebook */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={springTransition}
            className="relative z-10 mx-auto max-w-5xl rounded-[28px] bg-[#6E4F3A] p-2.5 sm:p-4 shadow-xl border border-[#8B6850]"
          >
            {/* Notebook Pages Container (3 blocks left, 3 sticky notes right) */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 rounded-[20px] overflow-hidden bg-[#FAF8F2] shadow-inner">
              {/* Center Spine Shading (Desktop Only) */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-20 bg-gradient-to-r from-black/10 via-black/20 to-black/10 opacity-35"
              />
              {/* Center Spine Ribbon Bookmark */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-3 h-16 z-30 bg-[#D86FA3] rounded-b-sm shadow-xs"
              />

              {/* LEFT PAGE: Sage Gingham Pattern — "Experiences" (3 Items) */}
              <div className="relative bg-sage-gingham p-5 sm:p-8 lg:pr-10 border-b lg:border-b-0 lg:border-r border-[#9BB58E]/35 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#2F4F38]/75">
                        Organisasi &amp; Kepemimpinan
                      </p>
                      <h3 className="font-script text-4xl sm:text-5xl text-[#2F4F38] leading-none mt-1">
                        Experiences
                      </h3>
                    </div>
                    <span className="rounded-full bg-white/85 border border-[#9BB58E]/50 px-3 py-1 text-xs font-semibold text-[#2F4F38]">
                      {experiences.length} Peran
                    </span>
                  </div>

                  <div className="space-y-4">
                    {experiences.map((exp) => {
                      const isExpanded = expandedId === exp.id;
                      return (
                        <div
                          key={exp.id}
                          className="rounded-2xl bg-white/92 border border-[#9BB58E]/45 shadow-[0_6px_18px_rgba(47,79,56,0.06)] overflow-hidden"
                        >
                          <div
                            role="button"
                            tabIndex={0}
                            aria-expanded={isExpanded}
                            onClick={() => toggleExperience(exp.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                toggleExperience(exp.id);
                              }
                            }}
                            className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer hover:bg-[#FAF8F2]/60 transition-colors"
                          >
                            <div className="space-y-1.5 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-[#FDEBF3] border border-[#F4B8D0]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#D86FA3]">
                                  {exp.badge}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3A3D39]/75">
                                  <Calendar className="w-3 h-3 text-[#9BB58E]" />
                                  {exp.period}
                                </span>
                              </div>
                              <h4 className="font-serif text-base sm:text-lg font-semibold text-[#2F4F38]">
                                {exp.organization}
                              </h4>
                              <p className="text-xs sm:text-sm font-semibold text-[#D86FA3]">
                                {exp.role}
                              </p>

                              {/* Documentation Pop-Up Trigger */}
                              <div className="pt-1">
                                <DocTriggerButton
                                  boardKey={exp.id}
                                  onOpen={setActiveBoardKey}
                                />
                              </div>
                            </div>

                            <span
                              className={`w-8 h-8 rounded-full bg-[#EEF4EA] text-[#2F4F38] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : 'rotate-0'
                              }`}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </span>
                          </div>

                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2 }}
                              className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 border-t border-[#9BB58E]/20"
                            >
                              <p className="text-xs sm:text-sm text-[#3A3D39] leading-relaxed mb-2.5">
                                {exp.summary}
                              </p>
                              <ul className="space-y-1.5">
                                {exp.bullets.map((b, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2 text-xs text-[#3A3D39]/90 leading-relaxed"
                                  >
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#D86FA3] shrink-0" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Notebook Left Page Footer */}
                <div className="mt-6 flex items-center justify-between text-[11px] font-serif italic text-[#2F4F38]/65 pt-2 border-t border-[#9BB58E]/30">
                  <span>Organisasi &amp; Komunitas</span>
                  <span>Hal. 01</span>
                </div>
              </div>

              {/* RIGHT PAGE: Cream Ruled Paper + 3 Sticky Notes with Washi Tape */}
              <div className="relative bg-cream-ruled p-5 sm:p-8 lg:pl-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#D86FA3]">
                        Prestasi, Kompetensi &amp; Aktivitas
                      </p>
                      <h3 className="font-script text-4xl sm:text-5xl text-[#D86FA3] leading-none mt-1">
                        Achievements &amp; Activities
                      </h3>
                    </div>
                  </div>

                  {/* Sticky Note 1: Prestasi & Kompetisi */}
                  <motion.div
                    whileHover={{ rotate: 0, y: -3 }}
                    transition={springTransition}
                    className="relative mt-4 mb-7 rounded-xl bg-[#FDEBF3]/95 border border-[#F4B8D0]/80 p-4 sm:p-5 shadow-[0_10px_24px_rgba(216,111,163,0.14)] -rotate-1"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -top-3 left-8 w-20 h-6 bg-[#9BB58E]/60 -rotate-6 rounded-xs shadow-xs border border-white/40"
                    />
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute -top-2.5 right-6 w-16 h-5 bg-[#F4B8D0]/70 rotate-6 rounded-xs shadow-xs border border-white/40"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pt-1">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-white/85 text-[#D86FA3] flex items-center justify-center shadow-xs">
                          <Trophy className="w-4 h-4" />
                        </span>
                        <h4 className="font-serif italic text-base sm:text-lg font-semibold text-[#2F4F38]">
                          Prestasi &amp; Kompetisi
                        </h4>
                      </div>
                      <DocTriggerButton
                        boardKey="kompetisi"
                        onOpen={setActiveBoardKey}
                      />
                    </div>

                    <ul className="space-y-2.5">
                      {achievementsAndCerts.achievements.map((item, idx) => (
                        <li
                          key={idx}
                          className="rounded-lg bg-white/80 border border-white px-3.5 py-2"
                        >
                          <p className="text-xs sm:text-sm font-semibold text-[#2F4F38] leading-snug">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-[#D86FA3]">
                            {item.issuer} • {item.year}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Sticky Note 2: Sertifikasi & Kompetensi */}
                  <motion.div
                    whileHover={{ rotate: 0, y: -3 }}
                    transition={springTransition}
                    className="relative mb-7 rounded-xl bg-[#EEF4EA]/95 border border-[#9BB58E]/60 p-4 sm:p-5 shadow-[0_10px_24px_rgba(47,79,56,0.12)] rotate-1"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -top-3 right-10 w-24 h-6 bg-[#F4B8D0]/75 rotate-3 rounded-xs shadow-xs border border-white/40"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pt-1">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-white/85 text-[#2F4F38] flex items-center justify-center shadow-xs">
                          <BadgeCheck className="w-4 h-4" />
                        </span>
                        <h4 className="font-serif italic text-base sm:text-lg font-semibold text-[#2F4F38]">
                          Sertifikasi &amp; Kompetensi
                        </h4>
                      </div>
                      <DocTriggerButton
                        boardKey="kompetensi"
                        onOpen={setActiveBoardKey}
                      />
                    </div>

                    <ul className="space-y-2">
                      {achievementsAndCerts.certifications.map((cert, idx) => (
                        <li
                          key={idx}
                          className="flex items-center justify-between gap-3 rounded-lg bg-white/80 border border-white px-3.5 py-2"
                        >
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-[#2F4F38]">
                              {cert.title}
                            </p>
                            <p className="text-[11px] text-[#3A3D39]/75">
                              {cert.issuer}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#DCE8D5] px-2.5 py-0.5 text-[10px] font-bold text-[#2F4F38]">
                            {cert.year}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Sticky Note 3: Kegiatan & Kontribusi Lainnya */}
                  <motion.div
                    whileHover={{ rotate: 0, y: -3 }}
                    transition={springTransition}
                    className="relative rounded-xl bg-[#FFF7E6]/95 border border-[#E6C79C]/75 p-4 sm:p-5 shadow-[0_10px_24px_rgba(139,94,52,0.1)] -rotate-1"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -top-3 left-10 w-20 h-6 bg-[#DCE8D5]/80 -rotate-3 rounded-xs shadow-xs border border-white/40"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pt-1">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-white/90 text-[#8B5E34] flex items-center justify-center shadow-xs">
                          <Compass className="w-4 h-4" />
                        </span>
                        <h4 className="font-serif italic text-base sm:text-lg font-semibold text-[#2F4F38]">
                          Kegiatan &amp; Kontribusi Lainnya
                        </h4>
                      </div>
                      <DocTriggerButton
                        boardKey="lainnya"
                        onOpen={setActiveBoardKey}
                      />
                    </div>

                    <ul className="space-y-2">
                      {achievementsAndCerts.otherActivities.map((act, idx) => (
                        <li
                          key={idx}
                          className="flex items-center justify-between gap-3 rounded-lg bg-white/85 border border-white px-3.5 py-2"
                        >
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-[#2F4F38]">
                              {act.title}
                            </p>
                            <p className="text-[11px] text-[#3A3D39]/75">
                              {act.issuer}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#FDEBF3] px-2.5 py-0.5 text-[10px] font-bold text-[#D86FA3]">
                            {act.year}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Notebook Right Page Footer */}
                <div className="flex items-center justify-between text-[11px] font-serif italic text-[#3A3D39]/60 pt-2 border-t border-[#9BB58E]/25">
                  <span>Serang, Banten</span>
                  <span>Anggun&apos;s Journal • Hal. 02</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lazy-Mounted 2-Level Editorial Documentation Pop-Up */}
      <AnimatePresence>
        {activeBoardKey && (
          <DocumentationModal
            boardKey={activeBoardKey}
            onClose={() => setActiveBoardKey(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default memo(NotebookSection);
