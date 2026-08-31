import React from 'react';
import { Award, CheckCircle2, Star, Users, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { PortfolioStats } from '../types';

interface StatsProps {
  stats: PortfolioStats;
}

export const Stats: React.FC<StatsProps> = ({ stats }) => {
  const statItems = [
    {
      id: 'stat-projects',
      value: stats.projectsCompleted,
      label: stats.projectsCompletedLabel,
      sublabel: 'Delivered for brands & creators across 15+ countries',
      icon: CheckCircle2,
      accent: 'from-[#B59A6A] to-[#8C734B]',
    },
    {
      id: 'stat-clients',
      value: stats.happyClients,
      label: stats.happyClientsLabel,
      sublabel: 'Founders, directors, agencies & global scaleups',
      icon: Users,
      accent: 'from-[#171717] to-[#6F6B63]',
    },
    {
      id: 'stat-rating',
      value: stats.averageRating,
      label: stats.averageRatingLabel,
      sublabel: 'Consistently praised for communication & craft',
      icon: Star,
      accent: 'from-[#B59A6A] to-[#171717]',
    },
  ];

  return (
    <section id="stats-section" className="py-14 sm:py-18 relative z-20 border-y border-[#E5E0D7] bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {statItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                id={`stat-card-${index + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E0D7] hover:border-[#B59A6A] hover:shadow-xl transition-all duration-300 shadow-sm overflow-hidden"
              >
                {/* Ambient Corner Light */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#B59A6A]/5 rounded-full blur-2xl group-hover:bg-[#B59A6A]/10 transition-colors pointer-events-none" />

                <div className="flex items-start justify-between mb-4">
                  <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#171717] transition-colors">
                    {item.value}
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] text-[#B59A6A] group-hover:bg-[#171717] group-hover:text-[#F7F4EE] group-hover:border-[#171717] transition-all duration-300 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#171717] tracking-tight flex items-center gap-2">
                  {item.label}
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B59A6A]" />
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#6F6B63] font-normal leading-relaxed">
                  {item.sublabel}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
