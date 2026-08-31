import React, { useState } from 'react';
import {
  Mail,
  ArrowUpRight,
  Sparkles,
  User,
  Layers,
  FileText,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ContactData, SiteSettings } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactProps {
  contact: ContactData;
  settings: SiteSettings;
}

export const Contact: React.FC<ContactProps> = ({ contact, settings }) => {
  const [clientName, setClientName] = useState('');
  const [selectedService, setSelectedService] = useState('Brand Identity');
  const [projectDetails, setProjectDetails] = useState('');

  // Encode prefilled WhatsApp message with client name and project details
  const buildWhatsAppMessage = () => {
    const greeting = clientName.trim()
      ? `Hello Muhammad Hamid,\nMy name is ${clientName.trim()}.\nI am reaching out regarding a *${selectedService}* project.`
      : `Hello Muhammad Hamid,\nI am reaching out regarding a *${selectedService}* project.`;

    const details = projectDetails.trim()
      ? `\n\n*Project Details:*\n${projectDetails.trim()}`
      : '';

    const closing = `\n\nLooking forward to discussing the project with you!`;

    return encodeURIComponent(`${greeting}${details}${closing}`);
  };

  // Encode prefilled Email body with client name and project details
  const buildEmailBody = () => {
    const greeting = clientName.trim()
      ? `Hello Muhammad,\n\nMy name is ${clientName.trim()}.\nI would like to discuss a ${selectedService} project with you.`
      : `Hello Muhammad,\n\nI would like to discuss a ${selectedService} project with you.`;

    const details = projectDetails.trim()
      ? `\n\nProject Scope & Details:\n${projectDetails.trim()}`
      : '\n\nPlease let me know your availability for a creative consultation.';

    const closing = `\n\nBest regards,\n${clientName.trim() || 'Prospective Client'}`;

    return encodeURIComponent(`${greeting}${details}${closing}`);
  };

  const whatsappDirectUrl = `https://wa.me/${contact.whatsappRaw || '923220226494'}?text=${buildWhatsAppMessage()}`;

  const mailtoSubject = encodeURIComponent(
    `Project Inquiry: ${selectedService} ${clientName.trim() ? `— ${clientName.trim()}` : ''}`
  );
  const emailDirectUrl = `mailto:${contact.email}?subject=${mailtoSubject}&body=${buildEmailBody()}`;

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappDirectUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSend = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = emailDirectUrl;
  };

  const servicesList = [
    'Brand Identity',
    'Packaging Design',
    'Social Media Design',
    'Advertising & Marketing',
    'Print Design',
    'YouTube & Content',
    'Web Graphics',
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 relative z-20 border-t border-[#E5E0D7] overflow-hidden bg-[#F7F4EE]">
      {/* Atmospheric Background */}
      <div className="absolute bottom-0 right-1/4 w-[700px] h-[450px] bg-gradient-to-t from-[#B59A6A]/10 to-transparent blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-[450px] h-[350px] bg-white blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E0D7] text-[#6F6B63] text-xs font-medium uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B59A6A]" />
            <span>Direct Project Inquiry</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#171717] tracking-tight leading-[1.05]">
            <span>Let's Build </span>
            <span className="text-[#B59A6A]">
              Something Exceptional.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#6F6B63] leading-relaxed max-w-xl mx-auto font-normal">
            Fill in your details and project goals below to start a direct inquiry with Muhammad Hamid.
          </p>
        </div>

        {/* Main Inquiry Card */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-10 rounded-3xl bg-white border border-[#E5E0D7] shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#B59A6A]/5 rounded-full blur-3xl pointer-events-none" />

            <form className="space-y-6 relative z-10">
              {/* Field 1: Client Name */}
              <div className="space-y-2">
                <label
                  htmlFor="inquiry-client-name"
                  className="text-xs uppercase tracking-wider font-semibold text-[#171717] flex items-center gap-2"
                >
                  <User className="w-3.5 h-3.5 text-[#B59A6A]" />
                  <span>Your Name / Company Name</span>
                  <span className="text-[#B59A6A]">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="inquiry-client-name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Alex Morgan / Apex Studios"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] placeholder-[#6F6B63]/60 focus:outline-none focus:border-[#B59A6A] focus:ring-1 focus:ring-[#B59A6A]/50 transition-all text-sm font-medium"
                    required
                  />
                </div>
              </div>

              {/* Field 2: Project Discipline / Category */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-[#171717] flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#B59A6A]" />
                  <span>Project Category / Discipline</span>
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {servicesList.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        selectedService === service
                          ? 'bg-[#171717] text-[#F7F4EE] shadow-md border border-[#171717]'
                          : 'bg-[#F7F4EE] border border-[#E5E0D7] text-[#6F6B63] hover:text-[#171717] hover:border-[#B59A6A]'
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* Field 3: Project Details & Goals */}
              <div className="space-y-2">
                <label
                  htmlFor="inquiry-project-details"
                  className="text-xs uppercase tracking-wider font-semibold text-[#171717] flex items-center gap-2"
                >
                  <FileText className="w-3.5 h-3.5 text-[#B59A6A]" />
                  <span>Project Details & Scope</span>
                  <span className="text-[#B59A6A]">*</span>
                </label>
                <textarea
                  id="inquiry-project-details"
                  rows={4}
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  placeholder="Tell me about your project, key goals, deliverables, or inspiration..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] placeholder-[#6F6B63]/60 focus:outline-none focus:border-[#B59A6A] focus:ring-1 focus:ring-[#B59A6A]/50 transition-all text-sm font-medium resize-none leading-relaxed"
                  required
                />
              </div>

              {/* Direct Launch Actions: WhatsApp & Email */}
              <div className="pt-4 space-y-3">
                <div className="text-xs text-[#6F6B63] text-center font-medium">
                  Select your preferred channel to send this inquiry directly:
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* WhatsApp Direct Action Button */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleWhatsAppSend}
                    id="btn-send-inquiry-whatsapp"
                    className="flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-[#F7F4EE] hover:bg-[#EFEAE1] text-[#171717] font-bold text-sm shadow-sm hover:border-[#B59A6A] transition-all cursor-pointer border border-[#E5E0D7]"
                  >
                    <WhatsAppIcon className="w-5 h-5 fill-[#B59A6A]" />
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 ml-0.5 text-[#6F6B63]" />
                  </motion.button>

                  {/* Email Direct Action Button */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleEmailSend}
                    id="btn-send-inquiry-email"
                    className="flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-[#F7F4EE] hover:bg-[#EFEAE1] text-[#171717] font-bold text-sm shadow-sm hover:border-[#B59A6A] transition-all cursor-pointer border border-[#E5E0D7]"
                  >
                    <Mail className="w-5 h-5 text-[#B59A6A]" />
                    <span>Send via Email</span>
                    <ArrowUpRight className="w-4 h-4 ml-0.5 text-[#6F6B63]" />
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
