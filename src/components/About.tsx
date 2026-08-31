import React from 'react';
import { Sparkles, Layers, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { AboutSectionData, SiteSettings } from '../types';

interface AboutProps {
  about: AboutSectionData;
  settings: SiteSettings;
  onNavigateToContact: () => void;
}

export const About: React.FC<AboutProps> = ({ about, settings, onNavigateToContact }) => {
  return (
    <section id="about" className="py-20 sm:py-28 relative z-20 border-t border-[#E5E0D7] overflow-hidden bg-white">
      {/* Background ambient gold glow */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-[#B59A6A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#B59A6A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F4EE] border border-[#E5E0D7] text-[#6F6B63] text-xs font-medium uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B59A6A]" />
            <span>Capabilities & Technical Stack</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight leading-tight">
            <span>Specialized Skills & </span>
            <span className="text-[#B59A6A]">
              Software Tool Suite
            </span>
          </h2>
        </div>

        {/* Competencies & Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Core Competencies Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-7 sm:p-8 rounded-3xl bg-[#F7F4EE] border border-[#E5E0D7] hover:border-[#B59A6A] transition-all duration-300 space-y-6 shadow-sm relative overflow-hidden"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E0D7] flex items-center justify-center text-[#171717] shadow-sm">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#171717] tracking-tight">
                  Specialized Competencies
                </h3>
                <p className="text-xs text-[#6F6B63]">
                  Strategic design disciplines & creative production
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {about.coreSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#E5E0D7] text-xs text-[#171717] font-medium hover:border-[#B59A6A] transition-all shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Master Tools Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-7 sm:p-8 rounded-3xl bg-[#F7F4EE] border border-[#E5E0D7] hover:border-[#B59A6A] transition-all duration-300 space-y-6 shadow-sm relative overflow-hidden"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E0D7] flex items-center justify-center text-[#171717] shadow-sm">
                <Cpu className="w-5 h-5 text-[#B59A6A]" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#171717] tracking-tight">
                  Software & Tool Suite
                </h3>
                <p className="text-xs text-[#6F6B63]">
                  Dedicated image & graphic design industry software
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {about.tools.map((tool, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#E5E0D7] text-xs text-[#171717] font-medium hover:border-[#B59A6A] transition-all shadow-sm"
                >
                  <div className="w-2 h-2 rounded-full bg-[#B59A6A]" />
                  <span>{tool}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
