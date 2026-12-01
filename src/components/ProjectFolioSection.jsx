import React, { memo, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderOpen,
  ArrowRight,
  X,
  ExternalLink,
  GitBranch,
  Sparkles,
  CheckCircle2,
  Layers,
  PenTool,
  FileText,
} from 'lucide-react';
import { projects, projectCategories } from '../data/portfolioData';

const springTransition = { type: 'spring', stiffness: 260, damping: 24 };

// Fanning positions for top 4 peeking cards inside the frosted folder
const fanTransforms = [
  { x: -78, y: -22, rotate: -11, hoverX: -116, hoverY: -42, hoverRotate: -16 },
  { x: -24, y: -34, rotate: -3, hoverX: -40, hoverY: -58, hoverRotate: -6 },
  { x: 28, y: -30, rotate: 4, hoverX: 42, hoverY: -54, hoverRotate: 7 },
  { x: 76, y: -18, rotate: 11, hoverX: 114, hoverY: -36, hoverRotate: 15 },
];

function ProjectFolioSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [folderHovered, setFolderHovered] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'all'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const peekingProjects = useMemo(
    () => filteredProjects.slice(0, 4),
    [filteredProjects]
  );

  // Close modal with Escape key & lock body scroll cleanly
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="folio"
      className="cv-auto relative py-16 sm:py-24 px-5 sm:px-8 overflow-hidden bg-[radial-gradient(circle_at_top,#FDEBF3_0%,#FAF8F2_58%,#F3EFE6_100%)]"
    >
      <div className="mx-auto max-w-6xl">
        {/* POSTfolio Header (Inspired by Image 3) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={springTransition}
          className="text-center mb-8 sm:mb-10"
        >
          <div className="inline-flex items-baseline justify-center select-none">
            <span className="font-sans font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#D86FA3]">
              POST
            </span>
            <span className="font-script text-6xl sm:text-7xl md:text-8xl text-[#2F4F38] -ml-1 leading-none">
              folio
            </span>
          </div>
          <p className="mt-2 text-sm sm:text-base text-[#3A3D39]/85 max-w-xl mx-auto">
            Koleksi 11 proyek pilihan di bidang AI &amp; Data Science, Web Development, serta UI/UX &amp; IoT.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {projectCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#2F4F38] text-[#FAF8F2] border-[#2F4F38] shadow-sm'
                      : 'bg-white/75 text-[#2F4F38] border-[#F4B8D0]/70 hover:border-[#D86FA3] hover:text-[#D86FA3]'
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

        {/* Centerpiece Chic Frosted Pink-Glass Folder */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={springTransition}
          className="relative mx-auto max-w-lg pt-20 sm:pt-24 pb-8 flex flex-col items-center"
        >
          <div
            onMouseEnter={() => setFolderHovered(true)}
            onMouseLeave={() => setFolderHovered(false)}
            onClick={() => setFolderHovered((prev) => !prev)}
            className="relative w-full max-w-[360px] sm:max-w-[420px] h-[250px] sm:h-[280px] select-none cursor-pointer"
          >
            {/* Soft Pink Glow Behind Folder */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[44px] bg-[radial-gradient(circle,rgba(244,184,208,0.45)_0%,transparent_70%)]"
            />

            {/* Back Folder Body + Top Tab */}
            <div className="absolute inset-x-0 bottom-0 top-4 rounded-[30px] bg-gradient-to-b from-[#D86FA3]/35 to-[#F4B8D0]/55 border border-white/75 shadow-inner">
              {/* Folder Tab Silhouette */}
              <div className="absolute -top-5 left-6 w-28 sm:w-32 h-7 rounded-t-2xl bg-[#E8A3C4]/80 border-t border-x border-white/70" />
            </div>

            {/* Peeking Layered Project Cards Inside the Folder */}
            <div className="absolute inset-x-0 top-0 h-44 flex items-center justify-center pointer-events-none">
              {peekingProjects.map((project, idx) => {
                const pos = fanTransforms[idx % fanTransforms.length];
                const isMobileCompact = idx > 2;
                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    animate={{
                      x: folderHovered ? pos.hoverX : pos.x,
                      y: folderHovered ? pos.hoverY : pos.y,
                      rotate: folderHovered ? pos.hoverRotate : pos.rotate,
                    }}
                    whileHover={{ scale: 1.07, y: pos.hoverY - 10 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 22 }}
                    className={`pointer-events-auto absolute w-32 sm:w-40 h-40 sm:h-44 rounded-2xl bg-gradient-to-br ${project.cardBg} ${project.textColor} p-3.5 text-left border-2 border-white/85 shadow-[0_10px_25px_rgba(47,79,56,0.16)] flex flex-col justify-between cursor-pointer ${
                      isMobileCompact ? 'hidden sm:flex' : 'flex'
                    }`}
                    style={{ zIndex: 10 + idx }}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider opacity-85 line-clamp-1">
                        {project.secondaryTag}
                      </span>
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-[#2F4F38] shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6B9E59]" />
                          Live
                        </span>
                      )}
                      {project.designUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-0.5 text-[9px] font-bold text-[#2F4F38] shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899]" />
                          Prototype
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-serif font-semibold text-xs sm:text-sm leading-snug line-clamp-3">
                        {project.title}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold opacity-90">
                        Buka <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Front Frosted Pink-Glass Folder Flap */}
            <div className="absolute inset-x-0 bottom-0 h-[185px] sm:h-[205px] z-20 rounded-[28px] bg-gradient-to-br from-[#F4B8D0]/65 via-[#FDEBF3]/50 to-[#D86FA3]/55 backdrop-blur-[8px] border border-white/85 shadow-lg p-5 sm:p-6 flex flex-col justify-between">
              {/* Top Folder Cutout Lip */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold text-[#2F4F38]">
                  <FolderOpen className="w-3.5 h-3.5 text-[#D86FA3]" />
                  <span>
                    {activeCategory === 'all' ? 'Semua Proyek' : activeCategory}
                  </span>
                </span>
                <span className="font-serif italic text-xs text-[#2F4F38]/80">
                  {filteredProjects.length} karya
                </span>
              </div>

              {/* Bottom Hint (Inspired by "→ Desliza") */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-[#2F4F38] font-semibold text-xs sm:text-sm">
                  <span className="w-7 h-7 rounded-full border border-[#2F4F38]/40 bg-white/60 flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    {folderHovered ? 'Klik kartu di atas' : 'Arahkan / Klik folder'}
                  </span>
                </div>
                <Sparkles className="w-4 h-4 text-[#D86FA3]" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Clean Responsive Bottom Preview Dock / Grid */}
        <div className="mt-4 rounded-3xl bg-white/80 border border-white/90 p-4 sm:p-6 shadow-md">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="font-serif italic text-lg sm:text-xl font-semibold text-[#2F4F38] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#D86FA3]" />
              <span>Daftar Proyek ({filteredProjects.length})</span>
            </h3>
            <span className="text-xs text-[#3A3D39]/70 hidden sm:inline">
              Klik kartu untuk melihat detail lengkap
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springTransition, delay: idx * 0.02 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedProject(project)}
                className="group text-left rounded-2xl bg-white/90 border border-[#F4B8D0]/55 hover:border-[#D86FA3] p-5 shadow-xs transition-colors duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-block rounded-full bg-[#FDEBF3] border border-[#F4B8D0]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#D86FA3]">
                        {project.category}
                      </span>
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4EA] border border-[#9BB58E]/60 px-2 py-0.5 text-[10px] font-bold text-[#2F4F38]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6B9E59]" />
                          Live
                        </span>
                      )}
                      {project.designUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FDEBF3] border border-[#F4B8D0]/80 px-2 py-0.5 text-[10px] font-bold text-[#D86FA3]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#EC4899]" />
                          Prototype
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-serif italic text-[#2F4F38]/70 shrink-0">
                      #{String(project.id).padStart(2, '0')}
                    </span>
                  </div>

                  <h4 className="font-serif text-lg font-semibold text-[#2F4F38] group-hover:text-[#D86FA3] transition-colors leading-snug mb-2">
                    {project.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-[#3A3D39]/85 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#9BB58E]/20 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#EEF4EA] px-2 py-0.5 text-[10px] font-semibold text-[#2F4F38]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F4F38] group-hover:text-[#D86FA3] shrink-0">
                    Detail <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Glassmorphic Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F4F38]/35 backdrop-blur-[6px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={springTransition}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl bg-[#FAF8F2]/95 border-2 border-white shadow-2xl overflow-hidden"
            >
              {/* Modal Top Gradient Banner */}
              <div
                className={`bg-gradient-to-r ${selectedProject.cardBg} ${selectedProject.textColor} px-6 py-5 pr-14`}
              >
                <span className="inline-block rounded-full bg-white/25 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-2">
                  {selectedProject.category} • {selectedProject.secondaryTag}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold leading-tight"
                >
                  {selectedProject.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup detail proyek"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/85 text-[#2F4F38] flex items-center justify-center shadow-sm hover:bg-[#FDEBF3] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D86FA3] mb-1.5">
                    Deskripsi Proyek
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-[#3A3D39]">
                    {selectedProject.description}
                  </p>
                </div>

                {selectedProject.highlights?.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2F4F38] mb-2">
                      Poin Utama
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedProject.highlights.map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-[#3A3D39]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#9BB58E] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2F4F38] mb-2">
                    Tech Stack &amp; Metode
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#FDEBF3] border border-[#F4B8D0]/80 px-3 py-1 text-xs font-semibold text-[#2F4F38]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links (only rendered when URL is provided in portfolioData.js) */}
                {(() => {
                  const repoHref = selectedProject.repoUrl || selectedProject.githubUrl;
                  const hasLinks =
                    selectedProject.liveUrl ||
                    repoHref ||
                    selectedProject.designUrl ||
                    selectedProject.paperUrl ||
                    selectedProject.demoUrl;

                  if (!hasLinks) return null;

                  return (
                    <div className="pt-2 flex flex-wrap gap-2.5">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4B8D0] to-[#D86FA3] text-white border border-[#FDEBF3] px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Kunjungi Website</span>
                        </a>
                      )}
                      {repoHref && (
                        <a
                          href={repoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#2F4F38] text-[#FAF8F2] px-4 py-2 text-xs font-semibold hover:bg-[#D86FA3] transition-colors"
                        >
                          <GitBranch className="w-4 h-4" />
                          <span>Repository GitHub</span>
                        </a>
                      )}
                      {selectedProject.designUrl && (
                        <a
                          href={selectedProject.designUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4B8D0] to-[#D86FA3] text-white border border-[#FDEBF3] px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
                        >
                          <PenTool className="w-4 h-4" />
                          <span>Lihat Prototype Figma</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {selectedProject.paperUrl && (
                        <a
                          href={selectedProject.paperUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#EEF4EA] border border-[#9BB58E]/60 text-[#2F4F38] px-4 py-2 text-xs font-semibold hover:bg-[#DCE8D5] transition-colors"
                        >
                          <FileText className="w-4 h-4" />
                          <span>Baca Paper</span>
                        </a>
                      )}
                      {selectedProject.demoUrl && (
                        <a
                          href={selectedProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#F4B8D0] text-[#2F4F38] px-4 py-2 text-xs font-semibold hover:bg-[#D86FA3] hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Lihat Demo</span>
                        </a>
                      )}
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default memo(ProjectFolioSection);
