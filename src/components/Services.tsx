import React from 'react';
import {
  Sparkles,
  LayoutGrid,
  Megaphone,
  Box,
  FileText,
  PlaySquare,
  Globe,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ServiceItem } from '../types';

interface ServicesProps {
  services: ServiceItem[];
  onSelectCategory?: (categoryName: string) => void;
}

// Icon mapper helper
const getServiceIcon = (iconName: string) => {
  switch (iconName?.toLowerCase()) {
    case 'sparkles':
      return Sparkles;
    case 'layoutgrid':
      return LayoutGrid;
    case 'megaphone':
      return Megaphone;
    case 'box':
      return Box;
    case 'filetext':
      return FileText;
    case 'playsquare':
      return PlaySquare;
    case 'globe':
      return Globe;
    default:
      return Sparkles;
  }
};

export const Services: React.FC<ServicesProps> = ({ services, onSelectCategory }) => {
  return (
    <section id="services" className="py-24 sm:py-32 relative z-20 bg-[#F7F4EE] border-t border-[#E5E0D7] overflow-hidden">
      {/* Background ambient gold glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#B59A6A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E0D7] text-[#6F6B63] text-xs font-medium uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B59A6A]" />
            <span>Core Creative Capabilities</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight leading-tight">
            <span>Design Disciplines Tailored for </span>
            <span className="text-[#B59A6A]">
              Global Scale
            </span>
          </h2>

          <p className="mt-4 text-[#6F6B63] text-sm sm:text-base leading-relaxed">
            From strategic brand identities and shelf-commanding luxury packaging to algorithmic social creative suites, I deliver complete end-to-end design solutions for international enterprises and creative ventures.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = getServiceIcon(service.iconName);
            return (
              <motion.div
                key={service.id}
                id={`service-card-${index + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E0D7] hover:border-[#B59A6A] hover:shadow-xl transition-all duration-300 flex flex-col justify-between shadow-sm"
              >
                <div>
                  {/* Icon & Category Ref */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] flex items-center justify-center text-[#171717] group-hover:bg-[#171717] group-hover:text-[#F7F4EE] transition-all duration-300 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-[11px] font-mono text-[#B59A6A] font-bold uppercase tracking-wider">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#171717] tracking-tight group-hover:text-[#171717] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[#6F6B63] leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Key Deliverables Checklist */}
                {service.deliverables && service.deliverables.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#E5E0D7] space-y-2">
                    <div className="text-[11px] font-semibold text-[#6F6B63] uppercase tracking-wider mb-2">
                      Key Deliverables:
                    </div>
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#171717]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B59A6A] flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
