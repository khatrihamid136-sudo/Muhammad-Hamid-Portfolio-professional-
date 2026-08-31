import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Megaphone,
  PlaySquare,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CategoryInfo, CategoryType, Project } from '../types';

interface PortfolioProps {
  projects: Project[];
  categories: CategoryInfo[];
  onSelectProject: (project: Project) => void;
}

// Category Icon Mapper
const getCategoryIcon = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes('brand') || lower.includes('logo')) return Sparkles;
  if (lower.includes('social')) return LayoutGrid;
  if (lower.includes('ad') || lower.includes('market')) return Megaphone;
  if (lower.includes('pack')) return Box;
  if (lower.includes('print')) return FileText;
  if (lower.includes('youtube') || lower.includes('content')) return PlaySquare;
  if (lower.includes('web')) return Globe;
  return Layers;
};

// Category Sample Highlights
const getCategoryHighlights = (name: string): string[] => {
  const lower = name.toLowerCase();
  if (lower.includes('brand')) return ['Vector Logo Systems', 'Brand Guidelines', 'Typography Rules'];
  if (lower.includes('social')) return ['Instagram Carousels', 'Conversion Creatives', 'Story Templates'];
  if (lower.includes('ad')) return ['Display Campaigns', 'Billboard Collateral', 'High-CTR Ad Creatives'];
  if (lower.includes('pack')) return ['Dieline Architecture', 'Luxury Box Finishing', 'Label Systems'];
  if (lower.includes('print')) return ['Press-Ready PDFs', 'Editorial Layouts', 'CMYK / Spot UV Specs'];
  if (lower.includes('youtube')) return ['3-Element Composition', 'High-CTR Thumbnails', 'Channel Banners'];
  if (lower.includes('web')) return ['Web Banners', 'Hero Asset Graphics', 'Figma Creative UI'];
  return ['Custom Graphics', 'High-Resolution Assets'];
};

export const Portfolio: React.FC<PortfolioProps> = ({
  projects,
  categories,
  onSelectProject,
}) => {
  // Initially null so NO images are visible when client lands
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active categories list
  const activeCategories = useMemo(() => {
    return categories.filter((c) => c.active).sort((a, b) => a.order - b.order);
  }, [categories]);

  // Project and Image counts per category
  const categoryStats = useMemo(() => {
    const stats: Record<string, { projectsCount: number; imagesCount: number }> = {};
    activeCategories.forEach((cat) => {
      const catProjects = projects.filter(
        (p) => p.category.toLowerCase() === cat.name.toLowerCase()
      );
      let totalImgs = 0;
      catProjects.forEach((p) => {
        totalImgs += 1 + (p.galleryImages?.length || 0);
      });
      stats[cat.name] = {
        projectsCount: catProjects.length,
        imagesCount: totalImgs,
      };
    });
    return stats;
  }, [projects, activeCategories]);

  // Filtered projects for the selected category
  const activeCategoryProjects = useMemo(() => {
    if (!selectedCategory) return [];
    return projects
      .filter((p) => {
        const matchesCategory = p.category.toLowerCase() === selectedCategory.toLowerCase();
        const matchesSearch =
          !searchQuery ||
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [projects, selectedCategory, searchQuery]);

  const currentCategoryInfo = useMemo(() => {
    if (!selectedCategory) return null;
    return activeCategories.find(
      (c) => c.name.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [activeCategories, selectedCategory]);

  const handleOpenCategory = (catName: string) => {
    setSelectedCategory(catName);
    setSearchQuery('');
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSearchQuery('');
  };

  return (
    <section id="work" className="py-24 sm:py-32 relative z-20 overflow-hidden bg-[#F7F4EE]">
      {/* Soft Ambient Background Lights */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#B59A6A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#B59A6A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* VIEW 1: CATEGORY SELECTION HUB (No Images Shown by Default) */}
        {!selectedCategory && (
          <div className="space-y-12">
            {/* Section Header */}
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E0D7] text-[#6F6B63] text-xs font-medium uppercase tracking-widest mb-4 shadow-sm">
                <Layers className="w-3.5 h-3.5 text-[#B59A6A]" />
                <span>Selected Portfolio & Case Studies</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight leading-tight">
                <span>Explore Design Work by </span>
                <span className="text-[#B59A6A]">
                  Category
                </span>
              </h2>

              <p className="mt-4 text-[#6F6B63] text-sm sm:text-base leading-relaxed">
                Click any category below to reveal its specific design gallery, case studies, and high-resolution commercial assets.
              </p>
            </div>

            {/* Category Cards Grid (Zero Images, Clean Commercial Buttons) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeCategories.map((cat, idx) => {
                const IconComponent = getCategoryIcon(cat.name);
                const stats = categoryStats[cat.name] || { projectsCount: 0, imagesCount: 0 };
                const highlights = getCategoryHighlights(cat.name);

                return (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    whileHover={{ y: -5 }}
                    onClick={() => handleOpenCategory(cat.name)}
                    id={`card-category-${cat.slug}`}
                    className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-[#E5E0D7] hover:border-[#B59A6A] hover:shadow-xl transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    {/* Top: Icon & Count Badge */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] group-hover:border-[#B59A6A] group-hover:bg-[#171717] flex items-center justify-center transition-colors">
                          <IconComponent className="w-6 h-6 text-[#171717] group-hover:text-[#F7F4EE] transition-colors" />
                        </div>

                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EE] border border-[#E5E0D7] text-[11px] font-semibold text-[#171717]">
                          <ImageIcon className="w-3 h-3 text-[#B59A6A]" />
                          <span>{stats.projectsCount} Projects</span>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#171717] group-hover:text-[#171717] transition-colors">
                          {cat.name}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-[#6F6B63] leading-relaxed line-clamp-2">
                          {cat.description}
                        </p>
                      </div>

                      {/* Deliverables Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {highlights.map((h, hIdx) => (
                          <span
                            key={hIdx}
                            className="px-2.5 py-1 rounded-md bg-[#F7F4EE] border border-[#E5E0D7] text-[11px] text-[#6F6B63] group-hover:border-[#B59A6A] transition-colors"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom: Dedicated Action Button */}
                    <div className="pt-6 mt-6 border-t border-[#E5E0D7] flex items-center justify-between">
                      <span className="text-xs font-bold text-[#6F6B63] group-hover:text-[#171717] transition-colors">
                        Click to View Images
                      </span>

                      <div className="flex items-center gap-1 px-4 py-2 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] group-hover:border-[#171717] group-hover:bg-[#171717] group-hover:text-[#F7F4EE] text-[#171717] text-xs font-bold transition-all shadow-sm">
                        <span>Open Category</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#B59A6A] group-hover:text-[#F7F4EE] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 2: ACTIVE CATEGORY GALLERY (Images Revealed Only for Selected Category) */}
        {selectedCategory && (
          <div className="space-y-8">
            {/* Top Navigation Bar with Back Button & Category Switcher */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E0D7] shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Back Button */}
                <button
                  type="button"
                  id="btn-back-to-categories"
                  onClick={handleBackToCategories}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#262626] border border-[#171717] text-[#F7F4EE] text-xs font-bold transition-all cursor-pointer shadow-md w-fit"
                >
                  <ArrowLeft className="w-4 h-4 text-[#B59A6A]" />
                  <span>← Back to All Categories</span>
                </button>

                {/* Search in this category */}
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-[#6F6B63] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={`Search in ${selectedCategory}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-8 py-2 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] text-xs text-[#171717] placeholder-[#6F6B63]/60 focus:outline-none focus:border-[#B59A6A] transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6F6B63] hover:text-[#171717]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Active Category Header Title */}
              <div className="pt-2 border-t border-[#E5E0D7] flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold text-[#B59A6A] uppercase tracking-wider">
                    Viewing Selected Category
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171717]">
                    {selectedCategory}
                  </h3>
                  {currentCategoryInfo?.description && (
                    <p className="text-xs sm:text-sm text-[#6F6B63] mt-1 max-w-2xl">
                      {currentCategoryInfo.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-[#171717] font-semibold px-3 py-1.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] w-fit">
                  <ImageIcon className="w-3.5 h-3.5 text-[#B59A6A]" />
                  <span>{activeCategoryProjects.length} Designs in Category</span>
                </div>
              </div>

              {/* Horizontal Quick Switcher to Other Categories */}
              <div className="pt-2 border-t border-[#E5E0D7] flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                <span className="text-[11px] text-[#6F6B63] font-semibold flex-shrink-0 mr-1">
                  Switch:
                </span>
                {activeCategories.map((cat) => {
                  const isCurrent = cat.name.toLowerCase() === selectedCategory.toLowerCase();
                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleOpenCategory(cat.name)}
                      className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#171717] text-[#F7F4EE] shadow-md border border-[#171717]'
                          : 'bg-[#F7F4EE] border border-[#E5E0D7] text-[#6F6B63] hover:text-[#171717] hover:border-[#B59A6A]'
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Images & Project Grid for ONLY this category */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {activeCategoryProjects.map((project) => {
                  const totalImages = 1 + (project.galleryImages?.length || 0);
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.25 }}
                      key={project.id}
                      id={`project-card-${project.id}`}
                      onClick={() => onSelectProject(project)}
                      className="group relative flex flex-col rounded-2xl bg-white border border-[#E5E0D7] hover:border-[#B59A6A] hover:shadow-xl overflow-hidden transition-all duration-300 shadow-sm cursor-pointer"
                    >
                      {/* Project Image Canvas */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F4EE]">
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                          loading="lazy"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                          <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/20 text-[11px] font-medium text-[#F7F4EE] tracking-wide shadow-sm">
                            {project.category}
                          </span>

                          <div className="flex items-center gap-1.5">
                            {totalImages > 1 && (
                              <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-medium text-[#F7F4EE] flex items-center gap-1">
                                <ImageIcon className="w-3 h-3 text-[#B59A6A]" />
                                <span>{totalImages} Images</span>
                              </span>
                            )}
                            {project.featured && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#171717]/90 backdrop-blur-md border border-white/20 text-[11px] font-bold text-[#B59A6A] shadow-sm">
                                <Sparkles className="w-3 h-3 text-[#B59A6A]" />
                                <span>Featured</span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Hover Overlay Button */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717] text-[#F7F4EE] text-xs font-bold shadow-lg group-hover:scale-105 transition-transform border border-white/20">
                            <Eye className="w-3.5 h-3.5 text-[#B59A6A]" />
                            <span>View Full Image</span>
                          </span>
                          <span className="text-[11px] text-[#F7F4EE] font-medium">
                            {totalImages} {totalImages === 1 ? 'image' : 'images'}
                          </span>
                        </div>
                      </div>

                      {/* Card Content Details */}
                      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-center justify-between text-[11px] text-[#6F6B63] font-medium mb-1.5 uppercase tracking-wider">
                            <span>{project.industry}</span>
                            <span className="text-[#B59A6A] font-mono">{project.year || '2024'}</span>
                          </div>

                          <h3 className="font-display text-lg font-bold text-[#171717] group-hover:text-[#171717] transition-colors leading-snug">
                            {project.title}
                          </h3>

                          <p className="mt-2 text-xs sm:text-sm text-[#6F6B63] line-clamp-2 leading-relaxed font-normal">
                            {project.shortDescription}
                          </p>
                        </div>

                        {/* Micro Deliverable Pills */}
                        {project.servicesProvided && project.servicesProvided.length > 0 && (
                          <div className="pt-3 border-t border-[#E5E0D7] flex flex-wrap gap-1.5">
                            {project.servicesProvided.slice(0, 3).map((srv, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] px-2 py-0.5 rounded bg-[#F7F4EE] text-[#6F6B63] border border-[#E5E0D7] transition-colors"
                              >
                                {srv}
                              </span>
                            ))}
                            {project.servicesProvided.length > 3 && (
                              <span className="text-[10px] px-1.5 py-0.5 text-[#6F6B63]">
                                +{project.servicesProvided.length - 3} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {activeCategoryProjects.length === 0 && (
              <div className="text-center py-16 px-4 rounded-2xl bg-white border border-[#E5E0D7] space-y-3">
                <p className="text-[#6F6B63] text-sm">No designs matched your search in this category.</p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-5 py-2 rounded-full bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] text-xs font-bold transition-all shadow-sm"
                >
                  Clear Search
                </button>
              </div>
            )}

            {/* Bottom Back Button */}
            <div className="text-center pt-6">
              <button
                type="button"
                onClick={handleBackToCategories}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#171717] hover:bg-[#262626] border border-[#171717] text-[#F7F4EE] text-xs font-bold transition-all cursor-pointer shadow-md"
              >
                <ArrowLeft className="w-4 h-4 text-[#B59A6A]" />
                <span>Back to Categories Overview</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
