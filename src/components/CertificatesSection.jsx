import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { certificates, certificateCategories } from '../data/portfolioData';
import { SparkleSVG } from './BotanicalSVGs';

const springTransition = { type: 'spring', stiffness: 260, damping: 24 };

const categoryStyles = {
  'Kompetisi & Konferensi': {
    badge: 'bg-[#FDEBF3] text-[#D86FA3] border-[#F4B8D0]/80',
    accent: '#D86FA3',
    secondary: '#2F4F38',
    bgGrad: 'from-[#FDEBF3] via-[#FAF8F2] to-[#F4B8D0]/35',
  },
  'Sertifikasi & Pelatihan': {
    badge: 'bg-[#EEF4EA] text-[#2F4F38] border-[#9BB58E]/60',
    accent: '#2F4F38',
    secondary: '#9BB58E',
    bgGrad: 'from-[#DCE8D5]/70 via-[#FAF8F2] to-[#EEF4EA]',
  },
  'Seminar & Bootcamp': {
    badge: 'bg-[#FAF3E6] text-[#8B5E34] border-[#E6C79C]/70',
    accent: '#D86FA3',
    secondary: '#9BB58E',
    bgGrad: 'from-[#FAF8F2] via-[#FDEBF3]/45 to-[#DCE8D5]/50',
  },
};

/**
 * Elegant lightweight SVG certificate mockup fallback when local images
 * are not yet placed in `public/certificates/`.
 */
function CertificateMockupFallback({ cert, large = false }) {
  const style = categoryStyles[cert.category] || categoryStyles['Kompetisi & Konferensi'];

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${style.bgGrad} flex flex-col items-center justify-between text-center select-none overflow-hidden ${
        large ? 'p-6 sm:p-10' : 'p-4'
      }`}
    >
      {/* Ornamental Double SVG Border */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <rect
          x="10"
          y="10"
          width="380"
          height="260"
          rx="12"
          fill="none"
          stroke={style.accent}
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <rect
          x="16"
          y="16"
          width="368"
          height="248"
          rx="8"
          fill="none"
          stroke={style.secondary}
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        {/* Corner Botanical Rosettes */}
        {[
          [26, 26],
          [374, 26],
          [26, 254],
          [374, 254],
        ].map(([cx, cy], idx) => (
          <g key={idx} transform={`translate(${cx}, ${cy})`}>
            <circle r="6" fill="#F4B8D0" fillOpacity="0.65" />
            <circle r="2.5" fill="#2F4F38" fillOpacity="0.7" />
          </g>
        ))}
      </svg>

      {/* Certificate Header */}
      <div className="relative z-10 flex flex-col items-center">
        <span
          className={`uppercase tracking-[0.22em] font-bold text-[#2F4F38]/75 ${
            large ? 'text-xs mb-1.5' : 'text-[9px] mb-1'
          }`}
        >
          Certificate of {cert.category === 'Sertifikasi & Pelatihan' ? 'Competence' : 'Achievement'}
        </span>
        <div className="w-12 h-0.5 bg-[#D86FA3]/60 rounded-full" />
      </div>

      {/* Recipient & Title */}
      <div className="relative z-10 max-w-md px-2 my-auto">
        <p
          className={`font-script text-[#D86FA3] leading-none ${
            large ? 'text-3xl sm:text-4xl mb-2' : 'text-2xl mb-1'
          }`}
        >
          Anggun Cahyaningrum
        </p>
        <p
          className={`font-serif font-semibold text-[#2F4F38] leading-snug ${
            large ? 'text-base sm:text-xl line-clamp-3' : 'text-xs sm:text-sm line-clamp-2'
          }`}
        >
          {cert.title}
        </p>
        <p
          className={`text-[#3A3D39]/75 mt-1 ${
            large ? 'text-xs sm:text-sm' : 'text-[10px] line-clamp-1'
          }`}
        >
          {cert.issuer}
        </p>
      </div>

      {/* Footer Seal & Date */}
      <div className="relative z-10 w-full flex items-center justify-between px-2 pt-2 border-t border-[#9BB58E]/25">
        <span
          className={`font-medium text-[#3A3D39]/75 ${
            large ? 'text-xs' : 'text-[9px]'
          }`}
        >
          {cert.date}
        </span>

        {/* Gold/Rose Wax Seal SVG */}
        <div className="flex items-center gap-1.5">
          {cert.credentialNo && large && (
            <span className="text-[10px] font-mono bg-white/80 px-2 py-0.5 rounded border border-[#9BB58E]/40 text-[#2F4F38]">
              {cert.credentialNo}
            </span>
          )}
          <div
            className={`rounded-full bg-gradient-to-br from-[#F4B8D0] to-[#D86FA3] border-2 border-white shadow-xs flex items-center justify-center text-white ${
              large ? 'w-9 h-9' : 'w-6 h-6'
            }`}
          >
            <Award className={large ? 'w-4 h-4' : 'w-3 h-3'} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const filteredCertificates = useMemo(
    () =>
      activeCategory === 'all'
        ? certificates
        : certificates.filter((cert) => cert.category === activeCategory),
    [activeCategory]
  );

  const visibleCertificates = useMemo(
    () =>
      activeCategory === 'all' && !showAll
        ? filteredCertificates.slice(0, 6)
        : filteredCertificates,
    [activeCategory, showAll, filteredCertificates]
  );

  const selectedCert =
    selectedIndex !== null ? filteredCertificates[selectedIndex] ?? null : null;

  const markImageFailed = useCallback((id) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setSelectedIndex(null);
    if (catId !== 'all') {
      setShowAll(false);
    }
  };

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredCertificates.length === 0) return null;
      return (prev - 1 + filteredCertificates.length) % filteredCertificates.length;
    });
  }, [filteredCertificates.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredCertificates.length === 0) return null;
      return (prev + 1) % filteredCertificates.length;
    });
  }, [filteredCertificates.length]);

  // Keyboard navigation & body scroll lock while Lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, handlePrev, handleNext]);

  return (
    <section
      id="certificates"
      className="cv-auto relative py-16 sm:py-24 px-5 sm:px-8 overflow-hidden bg-[radial-gradient(ellipse_at_top_right,#FDEBF3_0%,#FAF8F2_55%,#EEF4EA_100%)] border-t border-[#9BB58E]/30"
    >
      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={springTransition}
          className="text-center mb-9 sm:mb-11"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-2">
            <SparkleSVG className="w-4 h-4" color="#D86FA3" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#2F4F38]">
              Verified Credentials ({certificates.length})
            </span>
            <SparkleSVG className="w-4 h-4" color="#D86FA3" />
          </div>

          <h2 className="text-3xl sm:text-5xl text-[#2F4F38] font-serif font-semibold leading-tight">
            <span className="font-script text-5xl sm:text-6xl text-[#D86FA3] font-normal">
              Certificates
            </span>{' '}
            <span className="text-2xl sm:text-3xl italic font-normal text-[#2F4F38]/80">
              &amp;
            </span>{' '}
            <span>Credentials</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3A3D39]/85 max-w-2xl mx-auto">
            Kumpulan sertifikat kompetisi internasional, sertifikasi kompetensi resmi BNSP, pelatihan profesional, serta seminar &amp; bootcamp.
          </p>

          {/* Filter Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {certificateCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#2F4F38] text-[#FAF8F2] border-[#2F4F38] shadow-sm'
                      : 'bg-white/80 text-[#2F4F38] border-[#F4B8D0]/70 hover:border-[#D86FA3] hover:text-[#D86FA3]'
                  }`}
                >
                  {cat.label}{' '}
                  <span
                    className={`ml-1 rounded-full px-1.5 py-0.5 text-[11px] ${
                      isActive
                        ? 'bg-[#F4B8D0] text-[#2F4F38]'
                        : 'bg-[#FDEBF3] text-[#D86FA3]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Certificate Photo Grid (Photo-only framed cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCertificates.map((cert, idx) => {
            const hasFailed = Boolean(failedImages[cert.id]);

            return (
              <motion.button
                key={cert.id}
                type="button"
                aria-label={`Lihat sertifikat ${cert.title}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ ...springTransition, delay: (idx % 6) * 0.04 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative aspect-[16/11] w-full rounded-2xl bg-white/95 p-2 border border-white hover:border-[#D86FA3]/75 shadow-sm overflow-hidden transition-colors duration-200 cursor-pointer"
              >
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#FAF8F2]">
                  {!hasFailed ? (
                    <img
                      src={cert.imagePath}
                      alt={cert.title}
                      loading="lazy"
                      decoding="async"
                      onError={() => markImageFailed(cert.id)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <CertificateMockupFallback cert={cert} />
                  )}

                  {/* Top-Right Hover Zoom Hint */}
                  <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/85 text-[#2F4F38] border border-white flex items-center justify-center shadow-xs opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-[opacity,transform] duration-200">
                    <ZoomIn className="w-4 h-4 text-[#D86FA3]" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Show All / Show Less Toggle Button on "Semua" tab */}
        {activeCategory === 'all' && filteredCertificates.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#F4B8D0] hover:border-[#D86FA3] px-6 py-2.5 text-sm font-semibold text-[#2F4F38] hover:text-[#D86FA3] shadow-sm transition-colors duration-200 cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Tampilkan Lebih Sedikit</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Lihat Semua Sertifikat ({filteredCertificates.length})</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Crisp 60 FPS Lightbox Modal (opacity + scale animation only) */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2F4F38]/45 backdrop-blur-[6px]"
          >
            <motion.div
              key={selectedCert.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={springTransition}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FAF8F2] border-2 border-white shadow-2xl"
            >
              {/* Top Bar: Counter, Category & Close */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-[#FAF8F2]/95 border-b border-[#9BB58E]/25 px-5 sm:px-6 py-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-0.5 text-[11px] font-bold ${
                      (categoryStyles[selectedCert.category] || categoryStyles['Kompetisi & Konferensi']).badge
                    }`}
                  >
                    {selectedCert.category}
                  </span>
                  <span className="text-xs font-semibold text-[#3A3D39]/70">
                    {selectedIndex + 1} / {filteredCertificates.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Sertifikat sebelumnya"
                    title="Sebelumnya (Panah Kiri)"
                    className="w-8 h-8 rounded-full bg-white border border-[#9BB58E]/40 text-[#2F4F38] hover:bg-[#FDEBF3] hover:border-[#D86FA3] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Sertifikat berikutnya"
                    title="Berikutnya (Panah Kanan)"
                    className="w-8 h-8 rounded-full bg-white border border-[#9BB58E]/40 text-[#2F4F38] hover:bg-[#FDEBF3] hover:border-[#D86FA3] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Tutup lightbox sertifikat"
                    title="Tutup (Esc)"
                    className="w-8 h-8 rounded-full bg-[#2F4F38] text-[#FAF8F2] hover:bg-[#D86FA3] flex items-center justify-center transition-colors cursor-pointer ml-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Content (Photo-only view) */}
              <div className="p-3 sm:p-5 flex items-center justify-center bg-[#FAF8F2]">
                <div className="w-full rounded-2xl overflow-hidden border border-[#9BB58E]/30 bg-white shadow-sm flex items-center justify-center">
                  {!failedImages[selectedCert.id] ? (
                    <img
                      src={selectedCert.imagePath}
                      alt={selectedCert.title}
                      loading="eager"
                      decoding="async"
                      onError={() => markImageFailed(selectedCert.id)}
                      className="w-full max-h-[75vh] object-contain"
                    />
                  ) : (
                    <div className="w-full aspect-[16/11]">
                      <CertificateMockupFallback cert={selectedCert} large />
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Keyboard Hint & Prev/Next Bar */}
              <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-3 bg-[#EEF4EA]/60 border-t border-[#9BB58E]/25 text-xs text-[#3A3D39]/80">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 font-semibold text-[#2F4F38] hover:text-[#D86FA3] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <span className="hidden sm:inline text-[11px] text-[#3A3D39]/65">
                  Gunakan tombol ← / → untuk navigasi, Esc untuk menutup
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 font-semibold text-[#2F4F38] hover:text-[#D86FA3] cursor-pointer"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default memo(CertificatesSection);
