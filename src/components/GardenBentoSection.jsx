import React, { memo } from 'react';
import { motion } from 'framer-motion';
import {
  Bookmark,
  BrainCircuit,
  Code2,
  Award,
  Trophy,
  Cpu,
  AudioLines,
  PenTool,
} from 'lucide-react';
import { bentoHighlights } from '../data/portfolioData';

const springTransition = { type: 'spring', stiffness: 260, damping: 24 };

function BentoVisual({ type }) {
  if (type === 'ai') {
    return (
      <div className="flex items-center gap-2.5 mt-1 mb-3">
        <div className="w-11 h-11 rounded-2xl bg-white/80 border border-white flex items-center justify-center shadow-xs text-[#2F4F38]">
          <BrainCircuit className="w-6 h-6" />
        </div>
        <div className="flex items-center gap-1 rounded-full bg-white/75 border border-white px-3 py-1.5 text-[11px] font-semibold text-[#2F4F38]">
          <AudioLines className="w-3.5 h-3.5 text-[#D86FA3]" />
          <span>IndoBERT • Speech AI</span>
        </div>
      </div>
    );
  }
  if (type === 'web') {
    return (
      <div className="flex items-center gap-2.5 mt-1 mb-3">
        <div className="w-11 h-11 rounded-2xl bg-white/80 border border-white flex items-center justify-center shadow-xs text-[#D86FA3]">
          <Code2 className="w-6 h-6" />
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-white/75 border border-white px-3 py-1.5 text-[11px] font-semibold text-[#2F4F38]">
          <PenTool className="w-3.5 h-3.5 text-[#D86FA3]" />
          <Cpu className="w-3.5 h-3.5 text-[#2F4F38]" />
          <span>Laravel • Figma • IoT</span>
        </div>
      </div>
    );
  }
  if (type === 'genbi') {
    return (
      <div className="flex items-center gap-2.5 mt-1 mb-3">
        <div className="w-11 h-11 rounded-2xl bg-white/80 border border-white flex items-center justify-center shadow-xs text-[#2F4F38]">
          <Award className="w-6 h-6" />
        </div>
        <span className="rounded-full bg-[#2F4F38] text-[#FAF8F2] px-3 py-1 text-[11px] font-semibold tracking-wide">
          Bank Indonesia • Juli 2025
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2.5 mt-1 mb-3">
      <div className="w-11 h-11 rounded-2xl bg-white/80 border border-white flex items-center justify-center shadow-xs text-[#D86FA3]">
        <Trophy className="w-6 h-6" />
      </div>
      <span className="rounded-full bg-white/80 border border-[#F4B8D0] text-[#2F4F38] px-3 py-1 text-[11px] font-semibold">
        Winner & Presenter 2025
      </span>
    </div>
  );
}

function GardenBentoSection() {
  return (
    <section
      id="highlights"
      className="relative py-16 sm:py-20 px-5 sm:px-8 overflow-hidden bg-[#FAF8F2]"
    >
      {/* Single lightweight soft pastel sage-to-blush botanical backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(220,232,213,0.75)_0%,transparent_48%),radial-gradient(circle_at_85%_75%,rgba(244,184,208,0.55)_0%,transparent_52%)]"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={springTransition}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2F4F38]">
            Sorotan Utama <span className="font-script text-4xl sm:text-5xl text-[#D86FA3] font-normal">&amp; Fokus</span>
          </h2>
        </motion.div>

        {/* Glassmorphic Bento Container Frame (inspired by Image 2) */}
        <div className="rounded-[32px] p-4 sm:p-6 bg-white/45 backdrop-blur-[8px] border border-white/75 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {bentoHighlights.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ ...springTransition, delay: idx * 0.07 }}
                whileHover={{ y: -6 }}
                className="relative group"
              >
                {/* Notched Card Surface (no stacked blur inside parent container to obey 60fps rule) */}
                <div
                  className={`bento-notch-mask relative h-full rounded-[26px] bg-gradient-to-br ${item.accentGradient} border border-white/80 p-6 pr-14 pb-10 shadow-sm`}
                >
                  {/* Top-Right Bookmark Badge */}
                  <div
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#2F4F38] text-[#FAF8F2] flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-110"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </div>

                  {/* Mini Visual */}
                  <BentoVisual type={item.visualType} />

                  {/* Copy */}
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#3A3D39]/70">
                    {item.kicker}
                  </p>
                  <h3 className="font-serif italic text-xl sm:text-2xl font-semibold text-[#2F4F38] mt-0.5 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3A3D39]">
                    {item.description}
                  </p>
                </div>

                {/* Bottom-Right Circular Number Notch Badge (1 - 4) */}
                <div
                  aria-label={`Sorotan nomor ${item.number}`}
                  className="absolute bottom-1.5 right-1.5 w-11 h-11 rounded-full bg-[#FAF8F2] border-2 border-white shadow-sm flex items-center justify-center font-serif font-semibold text-lg text-[#2F4F38] transition-transform duration-200 group-hover:scale-105"
                >
                  {item.number}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(GardenBentoSection);
