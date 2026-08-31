import React, { useState } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  SlidersHorizontal,
  LogOut,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Database,
  Sparkles,
  Layers,
  Award,
  Users,
  Star,
  Download,
} from 'lucide-react';
import {
  CategoryInfo,
  Project,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from '../../types';
import { ProjectsManager } from './ProjectsManager';
import { SettingsManager } from './SettingsManager';

interface AdminDashboardProps {
  settings: SiteSettings;
  projects: Project[];
  categories: CategoryInfo[];
  services: ServiceItem[];
  testimonials: Testimonial[];
  onSaveSettings: (settings: SiteSettings) => void;
  onSaveProjects: (projects: Project[]) => void;
  onSaveCategories: (categories: CategoryInfo[]) => void;
  onSaveServices: (services: ServiceItem[]) => void;
  onSaveTestimonials: (testimonials: Testimonial[]) => void;
  onExportBackup: () => void;
  onImportBackup: (jsonStr: string) => boolean;
  onResetDefaults: () => void;
  onLogout: () => void;
  onBackToSite: () => void;
  onPreviewProject: (project: Project) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  settings,
  projects,
  categories,
  services,
  testimonials,
  onSaveSettings,
  onSaveProjects,
  onSaveCategories,
  onSaveServices,
  onSaveTestimonials,
  onExportBackup,
  onImportBackup,
  onResetDefaults,
  onLogout,
  onBackToSite,
  onPreviewProject,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'settings'>('overview');

  // Calculate quick metrics
  const totalProjects = projects.length;
  const activeCategoriesCount = categories.filter((c) => c.active).length;
  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#171717] flex flex-col">
      {/* Admin Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E5E0D7] px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#171717] flex items-center justify-center text-[#F7F4EE] font-bold text-xs">
            MH
          </div>
          <div>
            <h1 className="font-display text-sm sm:text-base font-bold text-[#171717] leading-tight">
              Muhammad Hamid — Admin Dashboard
            </h1>
            <span className="text-[11px] text-[#6F6B63]">
              Live Content & Case Study Manager
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onBackToSite}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E0D7] text-xs text-[#6F6B63] hover:text-[#171717] hover:bg-[#EFEAE1] transition-colors cursor-pointer"
          >
            <span>View Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-600 hover:bg-red-500/20 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Admin Shell */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-2">
          <div className="p-3 rounded-2xl bg-white border border-[#E5E0D7] space-y-1 shadow-sm">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#171717] text-[#F7F4EE] shadow-md'
                  : 'text-[#6F6B63] hover:text-[#171717] hover:bg-[#EFEAE1]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview & Health</span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-[#171717] text-[#F7F4EE] shadow-md'
                  : 'text-[#6F6B63] hover:text-[#171717] hover:bg-[#EFEAE1]'
              }`}
            >
              <div className="flex items-center gap-3">
                <FolderKanban className="w-4 h-4" />
                <span>Projects Manager</span>
              </div>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  activeTab === 'projects' ? 'bg-[#262626] text-[#F7F4EE]' : 'bg-[#F7F4EE] text-[#6F6B63]'
                }`}
              >
                {totalProjects}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#171717] text-[#F7F4EE] shadow-md'
                  : 'text-[#6F6B63] hover:text-[#171717] hover:bg-[#EFEAE1]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Site & Content Settings</span>
            </button>
          </div>

          {/* Quick Info Box */}
          <div className="p-4 rounded-2xl bg-white border border-[#E5E0D7] text-xs space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-[#171717] font-bold">
              <Database className="w-4 h-4 text-[#B59A6A]" />
              <span>Persistence Status</span>
            </div>
            <p className="text-[11px] text-[#6F6B63] leading-relaxed">
              Browser LocalStorage active with lossless JSON structure. Instant updates without page reloads.
            </p>
            <button
              onClick={onExportBackup}
              className="w-full py-2 rounded-lg bg-[#F7F4EE] hover:bg-[#EFEAE1] border border-[#E5E0D7] text-[11px] font-semibold text-[#171717] flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download JSON Backup</span>
            </button>
          </div>
        </aside>

        {/* Tab Content Panel */}
        <main className="flex-1 min-w-0">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Welcome Banner */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#171717] border border-[#262626] text-[#F7F4EE] relative overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-xl space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#F7F4EE] text-[11px] font-medium border border-white/10">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#B59A6A]" />
                    <span>Administrator Session Active</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F7F4EE] tracking-tight">
                    Welcome back, Muhammad Hamid
                  </h2>
                  <p className="text-xs sm:text-sm text-[#E5E0D7] leading-relaxed">
                    Your portfolio is currently displaying <span className="text-[#B59A6A] font-bold">{totalProjects} case studies</span> across the <span className="text-[#B59A6A] font-bold">{activeCategoriesCount} curated categories</span>.
                  </p>
                </div>
              </div>

              {/* Metric Cards Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-[#E5E0D7] space-y-1 shadow-sm">
                  <div className="text-[11px] uppercase tracking-wider text-[#6F6B63] font-semibold">
                    Total Projects
                  </div>
                  <div className="font-display text-3xl font-black text-[#171717]">{totalProjects}</div>
                  <div className="text-[10px] text-[#6F6B63]">Live in showcase</div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E5E0D7] space-y-1 shadow-sm">
                  <div className="text-[11px] uppercase tracking-wider text-[#6F6B63] font-semibold">
                    Active Categories
                  </div>
                  <div className="font-display text-3xl font-black text-[#171717]">{activeCategoriesCount}</div>
                  <div className="text-[10px] text-[#6F6B63]">Exact 7 disciplines</div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E5E0D7] space-y-1 shadow-sm">
                  <div className="text-[11px] uppercase tracking-wider text-[#6F6B63] font-semibold">
                    Featured Work
                  </div>
                  <div className="font-display text-3xl font-black text-[#171717]">{featuredCount}</div>
                  <div className="text-[10px] text-[#6F6B63]">Spotlight cases</div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E5E0D7] space-y-1 shadow-sm">
                  <div className="text-[11px] uppercase tracking-wider text-[#6F6B63] font-semibold">
                    Testimonials
                  </div>
                  <div className="font-display text-3xl font-black text-[#171717]">{testimonials.length}</div>
                  <div className="text-[10px] text-[#6F6B63]">Reviews recorded</div>
                </div>
              </div>

              {/* Category Distribution Breakdown */}
              <div className="p-6 rounded-2xl bg-white border border-[#E5E0D7] space-y-4 shadow-sm">
                <h3 className="font-display text-base font-bold text-[#171717]">
                  Portfolio Category Distribution
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {categories.map((cat) => {
                    const count = projects.filter((p) => p.category === cat.name).length;
                    return (
                      <div
                        key={cat.id}
                        className="p-3.5 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] flex items-center justify-between"
                      >
                        <span className="text-xs font-medium text-[#171717]">{cat.name}</span>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-white text-[#171717] border border-[#E5E0D7]">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROJECTS MANAGER */}
          {activeTab === 'projects' && (
            <ProjectsManager
              projects={projects}
              categories={categories}
              onSaveProjects={onSaveProjects}
              onPreviewProject={onPreviewProject}
            />
          )}

          {/* TAB 3: SETTINGS & CONTENT */}
          {activeTab === 'settings' && (
            <SettingsManager
              settings={settings}
              categories={categories}
              services={services}
              testimonials={testimonials}
              onSaveSettings={onSaveSettings}
              onSaveCategories={onSaveCategories}
              onSaveServices={onSaveServices}
              onSaveTestimonials={onSaveTestimonials}
              onExportBackup={onExportBackup}
              onImportBackup={onImportBackup}
              onResetDefaults={onResetDefaults}
            />
          )}
        </main>
      </div>
    </div>
  );
};
