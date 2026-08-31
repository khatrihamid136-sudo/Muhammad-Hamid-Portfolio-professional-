import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ContactData } from '../types';

interface FloatingWhatsAppProps {
  contact: ContactData;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ contact }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState('');

  const rawNumber = contact.whatsappRaw || '923220226494';
  const defaultText = contact.whatsappMessage || 'Hello Muhammad Hamid, I am interested in discussing a design project with you.';
  
  const handleDirectLaunch = () => {
    const finalMsg = encodeURIComponent(quickMsg.trim() || defaultText);
    window.open(`https://wa.me/${rawNumber}?text=${finalMsg}`, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto">
      {/* Interactive Quick Popup Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="mb-4 w-80 sm:w-88 rounded-2xl bg-white border border-[#E5E0D7] shadow-[0_20px_50px_rgba(23,23,23,0.15)] overflow-hidden text-[#171717]"
          >
            {/* Header with Dark Section styling */}
            <div className="p-4 bg-[#171717] border-b border-[#262626] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-[#262626] border border-[#B59A6A]/30 flex items-center justify-center text-[#B59A6A] shadow-sm">
                    <WhatsAppIcon className="w-5 h-5 fill-[#B59A6A]" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#171717]" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#F7F4EE] leading-tight">
                    Muhammad Hamid
                  </h4>
                  <span className="text-[11px] text-[#B59A6A] font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available for Projects
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-4 space-y-3 bg-[#F7F4EE]">
              <div className="p-3 rounded-xl bg-white border border-[#E5E0D7] text-xs text-[#6F6B63] leading-relaxed">
                👋 Hello! Ready to collaborate on Brand Identity, Packaging, Advertising, or Social Creatives? Click below to chat directly with me on WhatsApp.
              </div>

              <div className="space-y-1.5">
                <textarea
                  value={quickMsg}
                  onChange={(e) => setQuickMsg(e.target.value)}
                  placeholder="Optional: Enter a brief project note or question..."
                  rows={2}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-[#E5E0D7] text-[#171717] placeholder-[#6F6B63]/60 focus:outline-none focus:border-[#B59A6A] focus:ring-1 focus:ring-[#B59A6A]/30 transition-all resize-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleDirectLaunch();
                    }
                  }}
                />
              </div>

              <button
                onClick={handleDirectLaunch}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] font-bold text-xs border border-[#B59A6A]/30 shadow-md transition-all active:scale-[0.98] cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#B59A6A]" />
                <span>Open Direct WhatsApp Chat</span>
                <Send className="w-3 h-3 ml-1 text-[#B59A6A]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Main Action Button */}
      <motion.div
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative group"
      >
        {/* Animated ambient glow ring */}
        <span className="absolute -inset-1 rounded-full bg-[#B59A6A]/30 opacity-70 blur-md group-hover:opacity-100 transition-opacity" />

        <button
          id="btn-floating-whatsapp"
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#171717] border border-[#B59A6A]/40 text-[#F7F4EE] font-semibold text-xs shadow-[0_10px_30px_rgba(23,23,23,0.3)] transition-all cursor-pointer hover:bg-[#262626]"
          aria-label="Direct WhatsApp Chat"
        >
          <div className="w-7 h-7 rounded-full bg-[#262626] flex items-center justify-center text-[#B59A6A] border border-[#B59A6A]/30">
            <WhatsAppIcon className="w-4 h-4 fill-[#B59A6A]" />
          </div>
          <span className="hidden sm:inline font-display text-[#F7F4EE] font-bold tracking-wide">
            Direct WhatsApp
          </span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </button>
      </motion.div>
    </div>
  );
};
