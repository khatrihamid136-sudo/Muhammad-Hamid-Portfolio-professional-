import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Check,
  Share2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, SiteSettings } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  allProjects: Project[];
  settings: SiteSettings;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onNavigateToContact: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  allProjects,
  settings,
  onClose,
  onSelectProject,
  onNavigateToContact,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    // Lock body scroll when modal is open
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [project]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!project) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, allProjects]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  const handleNext = () => {
    if (nextProject) onSelectProject(nextProject);
  };

  const handlePrev = () => {
    if (prevProject) onSelectProject(prevProject);
  };

  const allImages = [project.coverImage, ...(project.galleryImages || [])].filter(Boolean);

  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div
        id="project-detail-overlay"
        className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-start justify-center p-0 sm:p-4 md:p-6 lg:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 25 }}
          transition={{ type: 'spring', damping: 28, stiffness: 350 }}
          className="relative w-full max-w-5xl bg-white border border-[#E5E0D7] sm:rounded-2xl shadow-2xl overflow-hidden min-h-screen sm:min-h-0 my-auto text-[#171717]"
        >
          {/* Header Action Bar */}
          <div className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-4 bg-white/95 backdrop-blur-md border-b border-[#E5E0D7]">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#EFEAE1] border border-[#E5E0D7] text-[#171717] tracking-wider">
                {project.category}
              </span>
              <span className="text-xs text-[#6F6B63] hidden sm:inline">•</span>
              <span className="text-xs text-[#6F6B63] font-medium hidden sm:inline">
                {project.industry}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-modal-prev"
                onClick={handlePrev}
                title="Previous Project (Left Arrow)"
                className="p-2 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] hover:border-[#B59A6A] hover:bg-[#EFEAE1] text-[#171717] transition-colors cursor-pointer"
                aria-label="Previous project"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                id="btn-modal-next"
                onClick={handleNext}
                title="Next Project (Right Arrow)"
                className="p-2 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] hover:border-[#B59A6A] hover:bg-[#EFEAE1] text-[#171717] transition-colors cursor-pointer"
                aria-label="Next project"
              >
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="btn-modal-share"
                onClick={handleShareLink}
                title="Copy Project Link"
                className="p-2 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] hover:border-[#B59A6A] hover:bg-[#EFEAE1] text-[#171717] transition-colors hidden sm:inline-flex cursor-pointer"
                aria-label="Share project"
              >
                {shareCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              </button>

              <button
                id="btn-modal-close"
                onClick={onClose}
                title="Close Modal (Escape)"
                className="p-2 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] hover:bg-[#171717] hover:border-[#171717] hover:text-[#F7F4EE] text-[#171717] transition-colors ml-1 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Visual Showcase */}
          <div className="p-4 sm:p-6 lg:p-8 space-y-8">
            {/* Primary Featured Image */}
            <div className="relative rounded-2xl overflow-hidden bg-[#F7F4EE] border border-[#E5E0D7] group shadow-md">
              <img
                src={allImages[activeImageIndex] || project.coverImage}
                alt={project.title}
                className="w-full h-auto max-h-[70vh] object-contain mx-auto bg-[#F7F4EE] transition-all duration-300"
                loading="eager"
              />
              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-mono text-[#F7F4EE] border border-white/20">
                {activeImageIndex + 1} / {allImages.length}
              </div>
            </div>

            {/* Thumbnail Gallery Row */}
            {allImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#B59A6A] ring-2 ring-[#B59A6A]/50 scale-105 shadow-md'
                        : 'border-[#E5E0D7] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Title & Metadata Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8 border-b border-[#E5E0D7]">
              <div className="lg:col-span-2 space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#171717] tracking-tight leading-tight">
                  {project.title}
                </h2>
                <p className="text-base text-[#6F6B63] leading-relaxed font-normal">
                  {project.fullDescription || project.shortDescription}
                </p>
              </div>

              {/* Project Quick Specs Box */}
              <div className="p-5 rounded-2xl bg-[#F7F4EE] border border-[#E5E0D7] space-y-4 shadow-sm">
                <h3 className="text-xs uppercase tracking-widest text-[#B59A6A] font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#B59A6A]" />
                  <span>Project Specifications</span>
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#E5E0D7]">
                    <span className="text-[#6F6B63]">Category</span>
                    <span className="text-[#171717] font-medium">{project.category}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-[#E5E0D7]">
                    <span className="text-[#6F6B63]">Industry</span>
                    <span className="text-[#171717] font-medium">{project.industry}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-[#E5E0D7]">
                    <span className="text-[#6F6B63]">Year</span>
                    <span className="text-[#B59A6A] font-mono font-medium">{project.year || '2024'}</span>
                  </div>

                  {project.clientCountry && (
                    <div className="flex justify-between py-1 border-b border-[#E5E0D7]">
                      <span className="text-[#6F6B63]">Client Region</span>
                      <span className="text-[#171717] font-medium">{project.clientCountry}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Case Study Deep-Dive Section */}
            {project.caseStudy && (
              <div className="space-y-8">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#B59A6A]" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#171717] tracking-tight">
                    Case Study Breakdown
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* The Challenge */}
                  <div className="p-5 rounded-2xl bg-[#F7F4EE] border border-[#E5E0D7] hover:border-[#B59A6A] transition-colors space-y-2">
                    <div className="text-xs font-bold tracking-wider text-[#B59A6A] uppercase">
                      01. The Challenge
                    </div>
                    <p className="text-xs sm:text-sm text-[#6F6B63] leading-relaxed font-normal">
                      {project.caseStudy.challenge ||
                        'Addressing strategic differentiation, legibility, and premium brand perception in a saturated marketplace.'}
                    </p>
                  </div>

                  {/* Creative Direction */}
                  <div className="p-5 rounded-2xl bg-[#F7F4EE] border border-[#E5E0D7] hover:border-[#B59A6A] transition-colors space-y-2">
                    <div className="text-xs font-bold tracking-wider text-[#171717] uppercase">
                      02. Creative Direction
                    </div>
                    <p className="text-xs sm:text-sm text-[#6F6B63] leading-relaxed font-normal">
                      {project.caseStudy.creativeDirection ||
                        'Pairing high-contrast typographic hierarchy with refined structural negative space and bespoke color tuning.'}
                    </p>
                  </div>

                  {/* Design Solution */}
                  <div className="p-5 rounded-2xl bg-[#F7F4EE] border border-[#E5E0D7] hover:border-[#B59A6A] transition-colors space-y-2">
                    <div className="text-xs font-bold tracking-wider text-[#B59A6A] uppercase">
                      03. Design Solution
                    </div>
                    <p className="text-xs sm:text-sm text-[#6F6B63] leading-relaxed font-normal">
                      {project.caseStudy.designSolution ||
                        'Crafting a unified vector design asset system with comprehensive production guides for multi-platform deployment.'}
                    </p>
                  </div>
                </div>

              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
