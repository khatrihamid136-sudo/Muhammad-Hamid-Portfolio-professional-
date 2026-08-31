import React from 'react';
import { Star, MessageSquare, Quote } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  return (
    <section id="testimonials" className="py-24 sm:py-32 relative z-20 bg-[#F7F4EE] border-t border-[#E5E0D7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E0D7] text-[#6F6B63] text-xs font-medium uppercase tracking-widest mb-4 shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 text-[#B59A6A]" />
            <span>Client Endorsements & Feedback</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#171717] tracking-tight leading-tight">
            Trusted by Founders & Creative Leaders
          </h2>

          <p className="mt-4 text-[#6F6B63] text-sm sm:text-base leading-relaxed">
            Collaborating with international teams to establish high-impact brand presence.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <div
              key={item.id}
              id={`testimonial-card-${index + 1}`}
              className="relative p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E0D7] hover:border-[#B59A6A] transition-all duration-300 flex flex-col justify-between shadow-sm"
            >
              <div>
                {/* Rating & Sample Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#B59A6A] text-[#B59A6A]" />
                    ))}
                  </div>

                  {item.isSample && (
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#F7F4EE] text-[#6F6B63] border border-[#E5E0D7]">
                      Sample Client Testimonial
                    </span>
                  )}
                </div>

                {/* Testimonial Quote */}
                <p className="text-sm sm:text-base text-[#171717] leading-relaxed font-normal italic mb-6">
                  "{item.testimonial}"
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="pt-5 border-t border-[#E5E0D7] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F7F4EE] border border-[#E5E0D7] flex items-center justify-center text-xs font-bold text-[#171717] uppercase tracking-wider">
                    {item.clientName
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#171717] tracking-tight">
                      {item.clientName}
                    </h4>
                    <p className="text-xs text-[#6F6B63]">
                      {item.role}, <span className="text-[#171717] font-medium">{item.company}</span>
                    </p>
                  </div>
                </div>

                {item.country && (
                  <span className="text-xs font-mono text-[#6F6B63] hidden sm:inline">
                    {item.country}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
