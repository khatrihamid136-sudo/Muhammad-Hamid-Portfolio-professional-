import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SiteSettings } from '../types';

interface NavbarProps {
  settings: SiteSettings;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  isAdminView?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  activeSection,
  onNavigate,
  isAdminView,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'about', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string, e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#F7F4EE]/90 backdrop-blur-md border-b border-[#E5E0D7] py-3.5 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand / Logo */}
          <button
            id="nav-logo-btn"
            onClick={() => handleNavClick('home')}
            className="text-left group flex items-center gap-3 cursor-pointer"
          >
            <div className="relative">
              <div className="relative w-10 h-10 rounded-xl bg-[#171717] border border-[#E5E0D7] flex items-center justify-center text-[#F7F4EE] font-bold text-sm tracking-wider shadow-sm group-hover:border-[#B59A6A] transition-all">
                <span className="font-display font-extrabold text-[#F7F4EE] group-hover:text-[#B59A6A] transition-colors">
                  MH
                </span>
              </div>
            </div>
            <div>
              <span className="font-display text-base sm:text-lg font-bold text-[#171717] tracking-tight group-hover:text-[#B59A6A] transition-colors block leading-tight flex items-center gap-1.5">
                {settings.designerName}
                <span className="w-1.5 h-1.5 rounded-full bg-[#B59A6A]" />
              </span>
              <span className="text-[11px] text-[#6F6B63] font-medium tracking-wide block sm:inline">
                {settings.professionalTitle.split('&')[0].trim()}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          {!isAdminView && (
            <nav className="hidden md:flex items-center gap-1 bg-white/80 border border-[#E5E0D7] px-3 py-1.5 rounded-full backdrop-blur-md shadow-sm relative">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[#F7F4EE] font-semibold'
                        : 'text-[#6F6B63] hover:text-[#171717] hover:bg-[#F7F4EE]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 rounded-full bg-[#171717] shadow-sm border border-[#171717]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {isAdminView ? (
              <button
                id="nav-back-to-site-btn"
                onClick={() => handleNavClick('home')}
                className="text-xs font-medium px-4 py-2 rounded-full border border-[#E5E0D7] text-[#171717] hover:bg-white transition-colors cursor-pointer"
              >
                ← Back to Public Website
              </button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                id="nav-cta-contact-btn"
                onClick={() => handleNavClick('contact')}
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-full bg-[#171717] text-[#F7F4EE] hover:bg-[#262626] transition-all duration-200 shadow-sm border border-[#171717] active:scale-[0.98] cursor-pointer"
              >
                <span>Let's Work Together</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#B59A6A]" />
              </motion.button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#E5E0D7] text-[#171717] hover:text-[#B59A6A] focus:outline-none shadow-sm"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#B59A6A]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#F7F4EE]/98 border-b border-[#E5E0D7] px-4 pt-3 pb-6 mt-3 shadow-xl backdrop-blur-xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={(e) => handleNavClick(link.id, e)}
                  className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer touch-manipulation select-none active:scale-[0.98] ${
                    activeSection === link.id
                      ? 'bg-[#171717] text-[#F7F4EE] font-semibold shadow-sm'
                      : 'text-[#6F6B63] hover:bg-white hover:text-[#171717]'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              <div className="pt-3 border-t border-[#E5E0D7] flex flex-col gap-2">
                <button
                  id="mobile-nav-cta-btn"
                  onClick={(e) => handleNavClick('contact', e)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-sm shadow-sm touch-manipulation cursor-pointer active:scale-[0.98]"
                >
                  <span>Let's Work Together</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B59A6A]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
