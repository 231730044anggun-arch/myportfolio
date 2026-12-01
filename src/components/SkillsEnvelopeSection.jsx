import React, { memo, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  PenTool,
  Code2,
  Palette,
  FileText,
  Table,
  Presentation,
  Cpu,
  Users,
  Clock,
  Lightbulb,
  Network,
  HeartHandshake,
  MailOpen,
  Mail,
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { PinkLilySVG, SparkleSVG } from './BotanicalSVGs';

const springTransition = { type: 'spring', stiffness: 260, damping: 24 };

const iconMap = {
  BrainCircuit,
  PenTool,
  Code2,
  Palette,
  FileText,
  Table,
  Presentation,
  Cpu,
  Users,
  Clock,
  Lightbulb,
  Network,
  HeartHandshake,
};

const filterTabs = [
  { id: 'all', label: 'Semua' },
  { id: 'hard', label: 'Hard Skills' },
  { id: 'soft', label: 'Soft Skills' },
];

function SkillsEnvelopeSection() {
  const [filter, setFilter] = useState('all');
  const [isOpen, setIsOpen] = useState(true);

  const visibleSkills = useMemo(() => {
    if (filter === 'hard') {
      return skillsData.hard.map((s) => ({ ...s, kind: 'Hard Skill' }));
    }
    if (filter === 'soft') {
      return skillsData.soft.map((s) => ({ ...s, kind: 'Soft Skill' }));
    }
    return [
      ...skillsData.hard.map((s) => ({ ...s, kind: 'Hard Skill' })),
      ...skillsData.soft.map((s) => ({ ...s, kind: 'Soft Skill' })),
    ];
  }, [filter]);

  return (
    <section
      id="skills"
      className="cv-auto relative py-16 sm:py-24 px-5 sm:px-8 overflow-hidden bg-sage-stripes border-y border-[#9BB58E]/30"
    >
      {/* Decorative Pink Lily in bottom right corner (inspired by Image 1) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -bottom-4 right-4 lg:right-14 opacity-90 -rotate-12"
      >
        <PinkLilySVG className="w-36 h-36 lg:w-44 lg:h-44" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* Title & Filter Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={springTransition}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-2">
            <SparkleSVG className="w-4 h-4" color="#D86FA3" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#2F4F38]">
              Toolkit &amp; Strengths
            </span>
            <SparkleSVG className="w-4 h-4" color="#D86FA3" />
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl text-[#2F4F38] leading-tight">
            <span className="font-script text-5xl sm:text-6xl md:text-7xl text-[#D86FA3]">
              Software
            </span>{' '}
            <span className="font-serif italic text-2xl sm:text-3xl text-[#2F4F38]/80 mx-1">
              &amp;
            </span>{' '}
            <span className="font-script text-5xl sm:text-6xl md:text-7xl text-[#2F4F38]">
              Skills
            </span>
          </h2>

          {/* Toggle Pill: Semua | Hard Skills | Soft Skills */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white/85 border border-[#F4B8D0]/70 p-1.5 shadow-sm">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'text-[#FAF8F2]'
                      : 'text-[#2F4F38] hover:text-[#D86FA3]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillsFilterPill"
                      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                      className="absolute inset-0 rounded-full bg-[#2F4F38] -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Centerpiece Interactive Pink Paper Envelope */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          onViewportEnter={() => setIsOpen(true)}
          viewport={{ once: true, amount: 0.15 }}
          transition={springTransition}
          className="relative mx-auto max-w-3xl pt-6 sm:pt-10 pb-4"
        >
          {/* Envelope Assembly */}
          <div className="relative mx-auto w-full rounded-3xl pt-8 sm:pt-10">
            {/* Back Pink Envelope Shadow & Flap */}
            <div className="relative mx-auto max-w-2xl">
              {/* Top Triangular Envelope Flap (rotates open/closed smoothly via transform only) */}
              <motion.div
                aria-hidden="true"
                animate={{
                  rotateX: isOpen ? 165 : 0,
                  y: isOpen ? -14 : 0,
                  opacity: isOpen ? 0.92 : 1,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                style={{ transformOrigin: 'top center' }}
                className="mx-auto w-[92%] h-20 sm:h-24 overflow-hidden pointer-events-none"
              >
                <svg
                  viewBox="0 0 600 100"
                  preserveAspectRatio="none"
                  className="w-full h-full drop-shadow-xs"
                >
                  <path
                    d="M0 100 L300 4 L600 100 Z"
                    fill="#F4B8D0"
                    stroke="#E79EC0"
                    strokeWidth="2"
                  />
                </svg>
              </motion.div>

              {/* Envelope Back Pocket */}
              <div className="relative rounded-b-3xl rounded-t-xl bg-[#F4B8D0] border-2 border-[#E597BB] shadow-lg px-3 sm:px-6 pt-3 pb-7 sm:pb-9">
                {/* Scalloped Cream Insert Card sliding up out of the envelope */}
                <motion.div
                  animate={{
                    y: isOpen ? -24 : 10,
                    opacity: isOpen ? 1 : 0.45,
                    scale: isOpen ? 1 : 0.97,
                  }}
                  transition={springTransition}
                  className="relative z-10 rounded-2xl bg-[#FAF8F2] border-2 border-dashed border-[#D86FA3]/40 px-4 sm:px-6 py-6 sm:py-7 shadow-md"
                >
                  {/* Decorative notebook holes at top */}
                  <div className="flex items-center justify-between mb-4 border-b border-[#9BB58E]/25 pb-2.5">
                    <span className="font-serif italic text-xs sm:text-sm text-[#2F4F38]/80">
                      Anggun&apos;s Skill Stickers ({visibleSkills.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsOpen((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FDEBF3] border border-[#F4B8D0] px-3 py-1 text-[11px] font-semibold text-[#2F4F38] hover:bg-[#F4B8D0]/40 transition-colors cursor-pointer"
                    >
                      {isOpen ? (
                        <>
                          <MailOpen className="w-3.5 h-3.5 text-[#D86FA3]" />
                          <span>Tutup Amplop</span>
                        </>
                      ) : (
                        <>
                          <Mail className="w-3.5 h-3.5 text-[#D86FA3]" />
                          <span>Buka Amplop</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Die-Cut Tactile Sticker Badges Fanning Out */}
                  <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
                    {visibleSkills.map((skill, idx) => {
                      const Icon = iconMap[skill.iconName] || SparkleSVG;
                      return (
                        <motion.div
                          key={skill.id}
                          initial={{ opacity: 0, y: 18, rotate: 0, scale: 0.9 }}
                          animate={{
                            opacity: isOpen ? 1 : 0.25,
                            y: isOpen ? 0 : 12,
                            rotate: isOpen ? skill.tilt : 0,
                            scale: isOpen ? 1 : 0.92,
                          }}
                          whileHover={{
                            scale: 1.09,
                            rotate: skill.tilt > 0 ? -2 : 2,
                            y: -5,
                          }}
                          whileTap={{ scale: 0.97 }}
                          transition={{
                            type: 'spring',
                            stiffness: 280,
                            damping: 20,
                            delay: isOpen ? idx * 0.025 : 0,
                          }}
                          title={`${skill.kind}: ${skill.name}`}
                          className="group relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 border-[2.5px] border-white shadow-sm cursor-default select-none"
                          style={{
                            backgroundColor: skill.bg,
                            color: skill.text,
                          }}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap">
                            {skill.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Front Pink Envelope Pocket Lip (SVG diagonal folds) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative -mt-4 h-10 sm:h-12 w-full overflow-hidden rounded-b-2xl"
                >
                  <svg
                    viewBox="0 0 600 60"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                  >
                    <path
                      d="M0 0 L300 46 L600 0 L600 60 L0 60 Z"
                      fill="#F7C7DB"
                      stroke="#E597BB"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M0 60 L300 18 L600 60 Z"
                      fill="#F4B8D0"
                      fillOpacity="0.9"
                    />
                  </svg>
                </div>

                {/* Envelope Bottom Seal Label */}
                <div className="mt-1 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#D86FA3]/40 px-3.5 py-1 text-[11px] font-serif italic text-[#2F4F38] shadow-xs">
                    <span>Sent with creativity &amp; precision</span>
                    <span className="text-[#D86FA3]">✿</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default memo(SkillsEnvelopeSection);
