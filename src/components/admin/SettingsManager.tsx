import React, { useState } from 'react';
import {
  Save,
  Download,
  Upload,
  RotateCcw,
  Sparkles,
  Layers,
  MessageSquare,
  Globe,
  Sliders,
  User,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  AboutSectionData,
  CategoryInfo,
  ContactData,
  PortfolioStats,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from '../../types';

interface SettingsManagerProps {
  settings: SiteSettings;
  categories: CategoryInfo[];
  services: ServiceItem[];
  testimonials: Testimonial[];
  onSaveSettings: (settings: SiteSettings) => void;
  onSaveCategories: (categories: CategoryInfo[]) => void;
  onSaveServices: (services: ServiceItem[]) => void;
  onSaveTestimonials: (testimonials: Testimonial[]) => void;
  onExportBackup: () => void;
  onImportBackup: (jsonStr: string) => boolean;
  onResetDefaults: () => void;
}

export const SettingsManager: React.FC<SettingsManagerProps> = ({
  settings,
  categories,
  services,
  testimonials,
  onSaveSettings,
  onSaveCategories,
  onSaveServices,
  onSaveTestimonials,
  onExportBackup,
  onImportBackup,
  onResetDefaults,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<
    'general' | 'about' | 'stats' | 'contact' | 'categories' | 'services' | 'testimonials' | 'backup'
  >('general');

  // Local form states
  const [siteForm, setSiteForm] = useState<SiteSettings>(JSON.parse(JSON.stringify(settings)));
  const [categoriesList, setCategoriesList] = useState<CategoryInfo[]>(
    JSON.parse(JSON.stringify(categories))
  );
  const [servicesList, setServicesList] = useState<ServiceItem[]>(
    JSON.parse(JSON.stringify(services))
  );
  const [testimonialsList, setTestimonialsList] = useState<Testimonial[]>(
    JSON.parse(JSON.stringify(testimonials))
  );

  const [saveAlert, setSaveAlert] = useState<string | null>(null);
  const [importJsonText, setImportJsonText] = useState('');

  const showSaveSuccess = (message = 'Settings saved successfully!') => {
    setSaveAlert(message);
    setTimeout(() => setSaveAlert(null), 3000);
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(siteForm);
    showSaveSuccess('General and Hero settings updated!');
  };

  const handleSaveAbout = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(siteForm);
    showSaveSuccess('About section and methodology updated!');
  };

  const handleSaveStats = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(siteForm);
    showSaveSuccess('Portfolio statistics updated!');
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(siteForm);
    showSaveSuccess('Contact channels updated!');
  };

  const handleSaveCategoriesList = () => {
    onSaveCategories(categoriesList);
    showSaveSuccess('Categories saved!');
  };

  const handleSaveServicesList = () => {
    onSaveServices(servicesList);
    showSaveSuccess('Services & Capabilities saved!');
  };

  const handleSaveTestimonialsList = () => {
    onSaveTestimonials(testimonialsList);
    showSaveSuccess('Testimonials updated!');
  };

  return (
    <div className="space-y-6">
      {/* Sub Tabs navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-3 border-b border-[#E5E0D7] scrollbar-thin">
        {[
          { id: 'general', label: 'Identity & Hero', icon: Sliders },
          { id: 'about', label: 'About & Process', icon: User },
          { id: 'stats', label: 'Statistics (200+, 40+)', icon: Sparkles },
          { id: 'contact', label: 'Contact & WhatsApp', icon: Globe },
          { id: 'categories', label: 'Categories (7)', icon: Layers },
          { id: 'services', label: 'Services', icon: Sliders },
          { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
          { id: 'backup', label: 'Backup & Restore', icon: Download },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex-shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#171717] text-[#F7F4EE] shadow-md'
                  : 'bg-white border border-[#E5E0D7] text-[#6F6B63] hover:text-[#171717] hover:bg-[#EFEAE1]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {saveAlert && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{saveAlert}</span>
        </div>
      )}

      {/* 1. Identity & Hero SubTab */}
      {activeSubTab === 'general' && (
        <form onSubmit={handleSaveGeneral} className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <h4 className="font-display text-base font-bold text-[#171717]">Brand & Designer Identity</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Designer Name
                </label>
                <input
                  type="text"
                  value={siteForm.designerName}
                  onChange={(e) => setSiteForm({ ...siteForm, designerName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Professional Title
                </label>
                <input
                  type="text"
                  value={siteForm.professionalTitle}
                  onChange={(e) => setSiteForm({ ...siteForm, professionalTitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                Distinctive Premium Tagline
              </label>
              <textarea
                rows={2}
                value={siteForm.tagline}
                onChange={(e) => setSiteForm({ ...siteForm, tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <h4 className="font-display text-base font-bold text-[#171717]">Hero Header Messaging</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Availability Pill Text
                </label>
                <input
                  type="text"
                  value={siteForm.heroIntro}
                  onChange={(e) => setSiteForm({ ...siteForm, heroIntro: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                    Primary CTA Label
                  </label>
                  <input
                    type="text"
                    value={siteForm.heroCtaPrimary}
                    onChange={(e) => setSiteForm({ ...siteForm, heroCtaPrimary: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                    Secondary CTA Label
                  </label>
                  <input
                    type="text"
                    value={siteForm.heroCtaSecondary}
                    onChange={(e) => setSiteForm({ ...siteForm, heroCtaSecondary: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                Hero Subtext / Positioning Statement
              </label>
              <textarea
                rows={3}
                value={siteForm.heroSubtext}
                onChange={(e) => setSiteForm({ ...siteForm, heroSubtext: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] shadow-md cursor-pointer flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Identity & Hero Settings</span>
          </button>
        </form>
      )}

      {/* 2. About & Process SubTab */}
      {activeSubTab === 'about' && (
        <form onSubmit={handleSaveAbout} className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <h4 className="font-display text-base font-bold text-[#171717]">About Biography & Narrative</h4>

            <div className="space-y-1 text-xs">
              <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                Section Headline
              </label>
              <input
                type="text"
                value={siteForm.about.headline}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    about: { ...siteForm.about, headline: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
              />
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Paragraph 1 (Lead Intro)
                </label>
                <textarea
                  rows={2}
                  value={siteForm.about.paragraph1}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      about: { ...siteForm.about, paragraph1: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Paragraph 2 (Global & Agency Scope)
                </label>
                <textarea
                  rows={2}
                  value={siteForm.about.paragraph2}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      about: { ...siteForm.about, paragraph2: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Paragraph 3 (Collaboration & Execution)
                </label>
                <textarea
                  rows={2}
                  value={siteForm.about.paragraph3}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      about: { ...siteForm.about, paragraph3: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Design Philosophy Quote
                </label>
                <input
                  type="text"
                  value={siteForm.about.philosophy}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      about: { ...siteForm.about, philosophy: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] shadow-md cursor-pointer flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save About Section Settings</span>
          </button>
        </form>
      )}

      {/* 3. Statistics SubTab */}
      {activeSubTab === 'stats' && (
        <form onSubmit={handleSaveStats} className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <h4 className="font-display text-base font-bold text-[#171717]">Verified Portfolio Metrics</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#F7F4EE] space-y-2 border border-[#E5E0D7]">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Projects Completed
                </label>
                <input
                  type="text"
                  value={siteForm.stats.projectsCompleted}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      stats: { ...siteForm.stats, projectsCompleted: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] font-bold"
                />
                <input
                  type="text"
                  value={siteForm.stats.projectsCompletedLabel}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      stats: { ...siteForm.stats, projectsCompletedLabel: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#6F6B63] text-[11px]"
                />
              </div>

              <div className="p-4 rounded-xl bg-[#F7F4EE] space-y-2 border border-[#E5E0D7]">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Happy Clients
                </label>
                <input
                  type="text"
                  value={siteForm.stats.happyClients}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      stats: { ...siteForm.stats, happyClients: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] font-bold"
                />
                <input
                  type="text"
                  value={siteForm.stats.happyClientsLabel}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      stats: { ...siteForm.stats, happyClientsLabel: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#6F6B63] text-[11px]"
                />
              </div>

              <div className="p-4 rounded-xl bg-[#F7F4EE] space-y-2 border border-[#E5E0D7]">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Average Rating
                </label>
                <input
                  type="text"
                  value={siteForm.stats.averageRating}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      stats: { ...siteForm.stats, averageRating: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] font-bold"
                />
                <input
                  type="text"
                  value={siteForm.stats.averageRatingLabel}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      stats: { ...siteForm.stats, averageRatingLabel: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#6F6B63] text-[11px]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] shadow-md cursor-pointer flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Statistics</span>
          </button>
        </form>
      )}

      {/* 4. Contact & Channels SubTab */}
      {activeSubTab === 'contact' && (
        <form onSubmit={handleSaveContact} className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <h4 className="font-display text-base font-bold text-[#171717]">Direct WhatsApp Configuration</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  WhatsApp Display Number
                </label>
                <input
                  type="text"
                  value={siteForm.contact.whatsappNumber}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      contact: { ...siteForm.contact, whatsappNumber: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Raw Number (Digits Only for wa.me URL)
                </label>
                <input
                  type="text"
                  value={siteForm.contact.whatsappRaw}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      contact: { ...siteForm.contact, whatsappRaw: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                Default Prefilled WhatsApp Message
              </label>
              <textarea
                rows={2}
                value={siteForm.contact.whatsappMessage}
                onChange={(e) =>
                  setSiteForm({
                    ...siteForm,
                    contact: { ...siteForm.contact, whatsappMessage: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <h4 className="font-display text-base font-bold text-[#171717]">Direct Email Configuration</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Email Address
                </label>
                <input
                  type="email"
                  value={siteForm.contact.email}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      contact: { ...siteForm.contact, email: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                  Default Email Subject
                </label>
                <input
                  type="text"
                  value={siteForm.contact.emailSubject}
                  onChange={(e) =>
                    setSiteForm({
                      ...siteForm,
                      contact: { ...siteForm.contact, emailSubject: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] shadow-md cursor-pointer flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Contact Settings</span>
          </button>
        </form>
      )}

      {/* 5. Categories SubTab (The EXACT 7 Categories) */}
      {activeSubTab === 'categories' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-display text-base font-bold text-[#171717]">The Exact 7 Categories</h4>
                <p className="text-xs text-[#6F6B63]">
                  Strictly mandated portfolio categories for Muhammad Hamid.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {categoriesList.map((cat, index) => (
                <div
                  key={cat.id}
                  className="p-3.5 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] flex items-center justify-between gap-4 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[#6F6B63] font-bold">0{index + 1}</span>
                    <input
                      type="text"
                      value={cat.name}
                      onChange={(e) => {
                        const next = [...categoriesList];
                        next[index].name = e.target.value as any;
                        setCategoriesList(next);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] font-medium w-64"
                    />
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer text-[#171717]">
                    <input
                      type="checkbox"
                      checked={cat.active}
                      onChange={(e) => {
                        const next = [...categoriesList];
                        next[index].active = e.target.checked;
                        setCategoriesList(next);
                      }}
                      className="w-4 h-4 rounded bg-white border-[#E5E0D7]"
                    />
                    <span>Active in Filter</span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSaveCategoriesList}
            className="px-6 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] shadow-md cursor-pointer flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Categories</span>
          </button>
        </div>
      )}

      {/* 6. Services SubTab */}
      {activeSubTab === 'services' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <h4 className="font-display text-base font-bold text-[#171717]">Services & Creative Capabilities</h4>
            
            <div className="space-y-4">
              {servicesList.map((srv, index) => (
                <div
                  key={srv.id}
                  className="p-4 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] space-y-3 text-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                        Service Title
                      </label>
                      <input
                        type="text"
                        value={srv.title}
                        onChange={(e) => {
                          const next = [...servicesList];
                          next[index].title = e.target.value;
                          setServicesList(next);
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] font-bold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                        Icon Key (Sparkles, Box, Megaphone, etc.)
                      </label>
                      <input
                        type="text"
                        value={srv.iconName}
                        onChange={(e) => {
                          const next = [...servicesList];
                          next[index].iconName = e.target.value;
                          setServicesList(next);
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#6F6B63] font-semibold uppercase text-[10px]">
                      International Client-Focused Description
                    </label>
                    <textarea
                      rows={2}
                      value={srv.description}
                      onChange={(e) => {
                        const next = [...servicesList];
                        next[index].description = e.target.value;
                        setServicesList(next);
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSaveServicesList}
            className="px-6 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] shadow-md cursor-pointer flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Services</span>
          </button>
        </div>
      )}

      {/* 7. Testimonials SubTab */}
      {activeSubTab === 'testimonials' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-display text-base font-bold text-[#171717]">Client Testimonials</h4>
                <p className="text-xs text-[#6F6B63]">
                  Manage endorsements. Notice: Demo reviews are clearly flagged as sample testimonials.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const newT: Testimonial = {
                    id: 'test-' + Date.now(),
                    clientName: 'New Client',
                    role: 'Founder',
                    company: 'Venture Studio',
                    country: 'United States',
                    rating: 5,
                    testimonial: 'Muhammad Hamid delivered exceptional brand design with great speed and precision.',
                    isSample: false,
                  };
                  setTestimonialsList([...testimonialsList, newT]);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] text-xs font-semibold"
              >
                + Add Testimonial
              </button>
            </div>

            <div className="space-y-4">
              {testimonialsList.map((item, index) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] space-y-3 text-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div className="space-y-1">
                      <label className="text-[#6F6B63] text-[10px] uppercase font-semibold">Client Name</label>
                      <input
                        type="text"
                        value={item.clientName}
                        onChange={(e) => {
                          const next = [...testimonialsList];
                          next[index].clientName = e.target.value;
                          setTestimonialsList(next);
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#6F6B63] text-[10px] uppercase font-semibold">Role</label>
                      <input
                        type="text"
                        value={item.role}
                        onChange={(e) => {
                          const next = [...testimonialsList];
                          next[index].role = e.target.value;
                          setTestimonialsList(next);
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#6F6B63] text-[10px] uppercase font-semibold">Company</label>
                      <input
                        type="text"
                        value={item.company}
                        onChange={(e) => {
                          const next = [...testimonialsList];
                          next[index].company = e.target.value;
                          setTestimonialsList(next);
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[#6F6B63] text-[10px] uppercase font-semibold">Country</label>
                      <input
                        type="text"
                        value={item.country || ''}
                        onChange={(e) => {
                          const next = [...testimonialsList];
                          next[index].country = e.target.value;
                          setTestimonialsList(next);
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#6F6B63] text-[10px] uppercase font-semibold">
                      Testimonial Quote
                    </label>
                    <textarea
                      rows={2}
                      value={item.testimonial}
                      onChange={(e) => {
                        const next = [...testimonialsList];
                        next[index].testimonial = e.target.value;
                        setTestimonialsList(next);
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center gap-2 text-[#6F6B63] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.isSample || false}
                        onChange={(e) => {
                          const next = [...testimonialsList];
                          next[index].isSample = e.target.checked;
                          setTestimonialsList(next);
                        }}
                        className="w-4 h-4 rounded bg-white border-[#E5E0D7]"
                      />
                      <span>Mark as Sample Testimonial (Demo)</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        setTestimonialsList(testimonialsList.filter((_, idx) => idx !== index));
                      }}
                      className="text-red-600 hover:text-red-500 text-xs inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSaveTestimonialsList}
            className="px-6 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] shadow-md cursor-pointer flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Testimonials</span>
          </button>
        </div>
      )}

      {/* 8. Backup & Restore SubTab */}
      {activeSubTab === 'backup' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
            <h4 className="font-display text-base font-bold text-[#171717]">Full JSON Export & Import</h4>
            <p className="text-xs text-[#6F6B63]">
              Download your complete portfolio database (all 36+ projects, categories, case studies, and settings) as a JSON file, or restore from a backup.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onExportBackup}
                className="px-5 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Download className="w-4 h-4 text-[#B59A6A]" />
                <span>Export Full Backup (JSON)</span>
              </button>
            </div>

            <div className="pt-4 border-t border-[#E5E0D7] space-y-2">
              <label className="text-[#6F6B63] font-semibold uppercase text-[10px] block">
                Paste JSON to Restore / Import
              </label>
              <textarea
                rows={4}
                value={importJsonText}
                onChange={(e) => setImportJsonText(e.target.value)}
                placeholder='{"version": "1.0", "settings": {...}, "projects": [...]}'
                className="w-full p-3 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] font-mono text-xs"
              />
              <button
                onClick={() => {
                  if (!importJsonText.trim()) return;
                  const success = onImportBackup(importJsonText);
                  if (success) {
                    showSaveSuccess('Backup successfully imported! Page is reloading...');
                    setTimeout(() => window.location.reload(), 1000);
                  } else {
                    alert('Invalid backup JSON format. Please verify the structure.');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] text-xs font-semibold"
              >
                Restore from Pasted JSON
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 space-y-3">
            <div className="flex items-center gap-2 text-red-600 font-bold text-xs">
              <AlertTriangle className="w-4 h-4" />
              <span>Factory Reset</span>
            </div>
            <p className="text-[#6F6B63] text-xs">
              Reset all projects, categories, services, and content back to the pristine default 36-project dataset.
            </p>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to reset everything to initial defaults?')) {
                  onResetDefaults();
                  window.location.reload();
                }
              }}
              className="px-4 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-700 text-xs font-bold border border-red-500/30 cursor-pointer"
            >
              Reset to Factory Defaults
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
