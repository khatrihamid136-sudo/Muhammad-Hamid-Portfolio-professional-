import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Target,
  Zap,
  ShieldCheck,
  Palette,
  Package,
  Layers,
  Printer,
  MousePointerClick,
  Megaphone,
  Globe,
  FileText,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ClientProblemCase } from '../types';

const getProblemIcon = (iconName?: string, category?: string): React.ElementType => {
  const name = (iconName || '').toLowerCase();
  const cat = (category || '').toLowerCase();

  if (name.includes('mouse') || name.includes('click') || cat.includes('ad')) return MousePointerClick;
  if (name.includes('palette') || cat.includes('brand')) return Palette;
  if (name.includes('package') || cat.includes('pack')) return Package;
  if (name.includes('zap') || cat.includes('youtube') || cat.includes('content')) return Zap;
  if (name.includes('printer') || cat.includes('print')) return Printer;
  if (name.includes('layers') || cat.includes('collateral') || cat.includes('social')) return Layers;
  if (name.includes('megaphone') || cat.includes('market')) return Megaphone;
  if (name.includes('globe') || cat.includes('web')) return Globe;
  if (name.includes('file')) return FileText;
  return Sparkles;
};

const DEFAULT_PROBLEMS_DATA: ClientProblemCase[] = [
  {
    id: 'ads-performance',
    category: 'Ad Performance',
    iconName: 'MousePointerClick',
    clientProblem: 'Low Ad Conversion & Ignored Social Creatives',
    problemSummary:
      'Clients spending high budgets on Meta & Google Ads but seeing low click-through rates (CTR) because standard templates blend into feeds and lack an immediate visual hook.',
    solutionTitle: 'High-Retention Performance Creative Systems',
    solutionSteps: [
      'Engineered high-contrast visual focal points that stop the user scroll within 0.5 seconds.',
      'Refined typography hierarchy so core value propositions are readable instantly on mobile screens.',
      'Implemented psychological color anchoring that naturally directs attention straight to the Call-to-Action.',
    ],
    businessOutcome: 'Drastically improved click-through rates (CTR) and lowered cost per acquisition across paid ad campaigns.',
    metricBadge: '40%+ Higher Ad CTR',
  },
  {
    id: 'brand-inconsistency',
    category: 'Brand Identity',
    iconName: 'Palette',
    clientProblem: 'Disjointed Brand Identity & Weak Market Credibility',
    problemSummary:
      'Businesses having mismatched logos, irregular fonts, and inconsistent graphics across social media, presentations, and websites, which weakens client trust and perceived value.',
    solutionTitle: 'Unified Master Brand Identity & Design Guidelines',
    solutionSteps: [
      'Constructed scalable vector logomarks with strict clear-space and lockup rules for all digital and physical formats.',
      'Defined a bulletproof brand style guide including bespoke color palette architectures and paired font systems.',
      'Delivered turn-key brand asset kits so internal teams maintain 100% visual consistency effortlessly.',
    ],
    businessOutcome: 'Elevated perceived brand authority, allowing businesses to position themselves as premium industry leaders.',
    metricBadge: '100% Brand Consistency',
  },
  {
    id: 'packaging-shelf',
    category: 'Packaging & Retail',
    iconName: 'Package',
    clientProblem: 'Retail Packaging Lost on Crowded Shelves',
    problemSummary:
      'Product packaging failing to stand out in physical retail aisles or premium eCommerce listings, resulting in slow turnover and missed customer appeal.',
    solutionTitle: 'High-Contrast Packaging Architecture & Dieline Engineering',
    solutionSteps: [
      'Crafted custom dieline layouts optimized for both shelf impact and tactile unboxing experience.',
      'Specified luxury finish accents (spot UV, metallic foils, emboss textures) for premium tactile depth.',
      'Tested packaging 3D mockups against competitors to ensure immediate visual dominance on shelves.',
    ],
    businessOutcome: 'Increased customer pick-up rates and stronger shelf presence in competitive retail markets.',
    metricBadge: 'Immediate Shelf Dominance',
  },
  {
    id: 'youtube-thumbnails',
    category: 'Content & Media',
    iconName: 'Zap',
    clientProblem: 'Low YouTube Thumbnail Click-Through Rate & View Drop-off',
    problemSummary:
      'Content creators and brands putting dozens of hours into video production but getting low views due to cluttered, illegible, or low-contrast thumbnail graphics.',
    solutionTitle: 'Mobile-First YouTube Thumbnail Engineering',
    solutionSteps: [
      'Designed bold, clean 3-element compositions (Subject + Emotion + 3-word punchy hook).',
      'Applied facial lighting enhancement and cutout separation to ensure instant clarity on small mobile feeds.',
      'Optimized typography with ultra-legible styling visible at 1-inch preview scale.',
    ],
    businessOutcome: 'Boosted organic impression click-through rates from initial release, multiplying total channel views.',
    metricBadge: 'Up to 3x Organic Impressions',
  },
  {
    id: 'print-production',
    category: 'Print & Pre-Press',
    iconName: 'Printer',
    clientProblem: 'Costly Print Errors, Color Shifts & Blurry Assets',
    problemSummary:
      'Companies suffering financial losses due to print files arriving pixelated, cut off at borders, or shifting from RGB screen colors to muddy print tones.',
    solutionTitle: 'Zero-Defect Technical Pre-Press & CMYK Calibration',
    solutionSteps: [
      'Vectorized all artwork and calibrated exact CMYK / Pantone spot color profiles for uniform industrial print reproduction.',
      'Applied strict bleed tolerances (3mm-5mm), crop marks, and fold line calibrations according to printer dielines.',
      'Provided 300+ DPI high-resolution master PDF/X-1a files ready for immediate large-scale industrial press runs.',
    ],
    businessOutcome: 'Completely eliminated reprint expenses and guaranteed flawless color accuracy on physical materials.',
    metricBadge: '0% Print Defect Rate',
  },
  {
    id: 'marketing-collateral',
    category: 'Marketing Collateral',
    iconName: 'Layers',
    clientProblem: 'Outdated Sales Decks & Cluttered Marketing Materials',
    problemSummary:
      'Sales teams and service providers using dense, text-heavy PDFs and outdated brochures that bore clients and fail to convert enterprise sales leads.',
    solutionTitle: 'Clean Visual Storytelling & High-Conversion Collateral',
    solutionSteps: [
      'Re-architected complex technical data and service lists into clear, digestible infographics and visual hierarchy.',
      'Designed modern corporate brochures, product one-pagers, and sales decks tailored for executive decision-makers.',
      'Optimized lightweight digital distribution files alongside high-res print-ready formats.',
    ],
    businessOutcome: 'Armed sales teams with polished, authoritative materials that shorten client closing cycles.',
    metricBadge: 'Higher Pitch Conversion',
  },
];

interface ClientProblemsSolvedProps {
  problems?: ClientProblemCase[];
  onNavigateToContact: () => void;
}

export const ClientProblemsSolved: React.FC<ClientProblemsSolvedProps> = ({
  problems,
  onNavigateToContact,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const rawProblems = problems && problems.length > 0 ? problems : DEFAULT_PROBLEMS_DATA;

  // Extract unique category names for filter tabs
  const categorySet = new Set<string>(['All']);
  rawProblems.forEach((p) => {
    if (p.category) categorySet.add(p.category);
  });
  const categories = Array.from(categorySet);

  const filteredProblems =
    selectedFilter === 'All'
      ? rawProblems
      : rawProblems.filter(
          (p) =>
            p.category.toLowerCase() === selectedFilter.toLowerCase() ||
            (selectedFilter === 'Packaging & Retail' && p.category.toLowerCase().includes('packaging'))
        );

  return (
    <section
      id="solutions"
      className="py-24 sm:py-32 relative z-20 border-t border-[#E5E0D7] overflow-hidden bg-[#F7F4EE]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#B59A6A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-white blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E0D7] text-[#6F6B63] text-xs font-medium uppercase tracking-widest shadow-sm">
            <Target className="w-3.5 h-3.5 text-[#B59A6A]" />
            <span>Problem Solver & Impact</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight leading-[1.1]">
            <span>Turning Client Challenges Into </span>
            <span className="text-[#B59A6A]">
              Proven Commercial Results
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#6F6B63] leading-relaxed max-w-2xl mx-auto font-normal">
            Great graphic design goes beyond looking good—it solves specific commercial bottlenecks. Here is how I solve real-world problems for clients:
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedFilter === cat
                    ? 'bg-[#171717] text-[#F7F4EE] shadow-md border border-[#171717]'
                    : 'bg-white border border-[#E5E0D7] text-[#6F6B63] hover:text-[#171717] hover:border-[#B59A6A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Problems & Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProblems.map((item, index) => {
              const IconComp = getProblemIcon(item.iconName, item.category);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="rounded-3xl bg-white border border-[#E5E0D7] hover:border-[#B59A6A] p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-sm relative group hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="space-y-5">
                    {/* Card Top: Category & Result Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] text-[11px] font-semibold">
                        <IconComp className="w-3.5 h-3.5 text-[#B59A6A]" />
                        <span>{item.category}</span>
                      </div>

                      <div className="px-2.5 py-1 rounded-full bg-[#EFEAE1] border border-[#E5E0D7] text-[#171717] text-[10px] font-bold tracking-wider flex items-center gap-1 shadow-sm">
                        <TrendingUp className="w-3 h-3 text-[#B59A6A]" />
                        <span>{item.metricBadge}</span>
                      </div>
                    </div>

                    {/* The Problem (Pain Point) */}
                    <div className="p-4 rounded-2xl bg-[#F7F4EE] border border-[#E5E0D7] space-y-2">
                      <div className="flex items-center gap-2 text-[#171717] text-xs font-bold uppercase tracking-wider">
                        <AlertCircle className="w-3.5 h-3.5 text-[#B59A6A]" />
                        <span>The Client Problem</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#171717] leading-snug">
                        {item.clientProblem}
                      </h3>
                      <p className="text-xs text-[#6F6B63] leading-relaxed">
                        {item.problemSummary}
                      </p>
                    </div>

                    {/* The Strategic Graphic Solution */}
                    <div className="space-y-3 pt-1">
                      <div className="flex items-center gap-2 text-[#171717] text-xs font-bold uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B59A6A]" />
                        <span>{item.solutionTitle}</span>
                      </div>

                      <ul className="space-y-2 text-xs text-[#6F6B63] leading-relaxed">
                        {item.solutionSteps.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B59A6A] mt-1.5 shrink-0" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Bottom: Business Outcome */}
                  <div className="pt-4 border-t border-[#E5E0D7]">
                    <div className="text-xs text-[#6F6B63] leading-relaxed">
                      <span className="text-[#171717] font-semibold">Outcome: </span>
                      {item.businessOutcome}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-[#171717] border border-[#2E2A24] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-display text-xl font-bold text-[#F7F4EE] tracking-tight flex items-center justify-center md:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-[#B59A6A]" />
              <span>Have a specific design problem in your business?</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#A39E93] max-w-xl">
              Whether you need to boost ad performance, refresh your brand identity, or prepare error-free packaging and print files, let's create a custom visual solution.
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigateToContact}
            className="shrink-0 px-6 py-3.5 rounded-2xl bg-[#F7F4EE] hover:bg-white text-[#171717] font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer border border-[#E5E0D7] flex items-center gap-2"
          >
            <span>Discuss Your Project Problem</span>
            <ArrowRight className="w-4 h-4 text-[#B59A6A]" />
          </button>
        </div>
      </div>
    </section>
  );
};
