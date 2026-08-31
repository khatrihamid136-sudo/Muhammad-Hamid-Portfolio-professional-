import React from 'react';
import { ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onNavigate, onOpenAdmin }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="py-16 border-t border-[#2E2A24] bg-[#171717] relative z-20 text-[#A39E93] text-xs overflow-hidden">
      {/* Soft Ambient Gold accent line in footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-[#B59A6A]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-[#2E2A24]">
          {/* Brand Col */}
          <div className="text-center md:text-left space-y-1">
            <h3 className="font-display text-lg font-bold text-[#F7F4EE] tracking-tight flex items-center justify-center md:justify-start gap-2">
              <span>{settings.designerName}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B59A6A]" />
            </h3>
            <p className="text-xs text-[#A39E93] font-medium">
              {settings.professionalTitle}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[#A39E93]">
            {['home', 'work', 'services', 'solutions', 'about', 'contact'].map((id) => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className="hover:text-[#F7F4EE] transition-colors cursor-pointer capitalize hover:text-[#B59A6A]"
              >
                {id === 'about' ? 'skills' : id}
              </button>
            ))}
          </div>

          {/* Scroll to Top */}
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-[#262626] border border-[#2E2A24] hover:border-[#B59A6A] text-[#F7F4EE] transition-all cursor-pointer shadow-sm"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#B59A6A] transition-transform group-hover:-translate-y-0.5" />
          </motion.button>
        </div>

        {/* Bottom Copyright & Secret Admin Trigger inside (©) symbol */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A39E93]">
          <div>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-[#A39E93] hover:text-[#F7F4EE] transition-colors cursor-pointer select-none"
              title=""
              aria-label="Copyright"
            >
              ©
            </button>{' '}
            {currentYear} <span className="text-[#F7F4EE] font-medium">{settings.designerName}</span>. {settings.copyrightText}
          </div>

          <div className="text-[11px] text-[#6F6B63]">
            Crafted with precision & commercial design excellence.
          </div>
        </div>
      </div>
    </footer>
  );
};
