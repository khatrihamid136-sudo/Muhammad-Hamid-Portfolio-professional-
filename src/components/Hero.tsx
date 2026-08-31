import React from 'react';
import { ArrowDown, ArrowUpRight, Globe, Sparkles, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { SiteSettings } from '../types';

interface HeroProps {
  settings: SiteSettings;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onNavigate }) => {
  return (
    <section
      id="home"
      className="relative min-h-[94vh] flex items-center justify-center pt-28 pb-20 overflow-hidden"
    >
      {/* Atmospheric Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Radial Ambient Gold Glow */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[850px] h-[350px] sm:h-[500px] bg-gradient-to-b from-[#B59A6A]/15 via-[#B59A6A]/5 to-transparent blur-3xl rounded-full"
        />

        {/* Luminous Soft Warm Center Orb */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] h-[200px] sm:h-[300px] bg-[#FFFFFF] blur-3xl rounded-full"
        />

        {/* Right Corner Subtle Glow */}
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-[#B59A6A]/10 blur-3xl rounded-full" />
        
        {/* Left Corner Subtle Glow */}
        <div className="absolute bottom-10 -left-32 w-96 h-96 bg-[#E5E0D7]/40 blur-3xl rounded-full" />
        
        {/* Architectural Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(23,23,23,0.4) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
        
        {/* Minimalist Top Linear Border */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#B59A6A]/40 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Availability Badge with Glowing Pulse */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E5E0D7] text-[#6F6B63] text-xs font-medium tracking-wide mb-8 shadow-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B59A6A] opacity-80"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#B59A6A]"></span>
          </span>
          <span className="text-[#171717] font-medium flex items-center gap-1.5">
            {settings.heroIntro}
            <Sparkles className="w-3.5 h-3.5 text-[#B59A6A]" />
          </span>
        </motion.div>

        {/* Name & Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4 mb-6"
        >
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#171717] leading-[1.05]">
            <span>Muhammad </span>
            <span className="text-[#B59A6A]">
              Hamid
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[#6F6B63] text-sm sm:text-base md:text-lg font-medium tracking-wide">
            <span className="text-[#171717] font-semibold px-2 py-0.5 rounded bg-[#EFEAE1] border border-[#E5E0D7]">
              {settings.professionalTitle}
            </span>
            <span className="text-[#E5E0D7] hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 text-[#6F6B63]">
              <Globe className="w-4 h-4 text-[#B59A6A]" />
              <span>International Client Focus</span>
            </span>
          </div>
        </motion.div>

        {/* Distinctive Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-10"
        >
          <p className="font-display text-xl sm:text-2xl md:text-3xl text-[#171717] font-semibold tracking-tight leading-snug">
            "{settings.tagline}"
          </p>

          <p className="mt-4 text-[#6F6B63] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            {settings.heroSubtext}
          </p>
        </motion.div>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          {/* Primary View Work Button */}
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            id="hero-cta-work"
            onClick={() => onNavigate('work')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#171717] text-[#F7F4EE] font-bold text-sm hover:bg-[#262626] transition-all duration-200 shadow-md border border-[#171717] active:scale-[0.98] cursor-pointer group"
          >
            <span>{settings.heroCtaPrimary}</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5 text-[#B59A6A]" />
          </motion.button>

          {/* Secondary Direct Inquiry / Contact Button */}
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            id="hero-cta-contact"
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white border border-[#E5E0D7] text-[#171717] font-semibold text-sm hover:bg-[#EFEAE1] hover:border-[#B59A6A] transition-all duration-200 shadow-sm active:scale-[0.98] cursor-pointer group"
          >
            <span>{settings.heroCtaSecondary}</span>
            <ArrowUpRight className="w-4 h-4 text-[#B59A6A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171717]" />
          </motion.button>
        </motion.div>

        {/* Key Competency Micro-Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-14 pt-8 border-t border-[#E5E0D7] flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-[#6F6B63]"
        >
          {[
            'Brand Identity Systems',
            'Packaging & Labels',
            'Advertising Collateral',
            'Editorial & Print',
            'Social & Performance Creative',
            'YouTube & Content Graphics',
          ].map((item, idx) => (
            <motion.span
              whileHover={{ scale: 1.05, y: -1 }}
              key={idx}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5E0D7] text-[#6F6B63] font-medium hover:border-[#B59A6A] hover:text-[#171717] transition-all cursor-default shadow-sm"
            >
              {item}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
