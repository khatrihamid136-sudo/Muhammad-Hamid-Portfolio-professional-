import React, { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Copy,
  Sparkles,
  Image as ImageIcon,
  Upload,
  Layers,
  Check,
  X,
  Star,
  Eye,
  ArrowUpDown,
  RefreshCw,
  Palette,
  Wrench,
  HelpCircle,
  Database,
  CheckCircle2,
  AlertCircle,
  Code,
} from 'lucide-react';
import { CategoryInfo, CategoryType, Project } from '../../types';
import { optimizeImageFile, storage } from '../../utils/storage';
import { supabaseService } from '../../services/supabaseService';
import { uploadImageToSupabaseStorage } from '../../lib/supabase';

interface ProjectsManagerProps {
  projects: Project[];
  categories: CategoryInfo[];
  onSaveProjects: (projects: Project[]) => void;
  onPreviewProject: (project: Project) => void;
}

export const ProjectsManager: React.FC<ProjectsManagerProps> = ({
  projects,
  categories,
  onSaveProjects,
  onPreviewProject,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Partial<Project>>({});
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSuccessMessage, setAiSuccessMessage] = useState<string | null>(null);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newColorHex, setNewColorHex] = useState('#FFFFFF');
  const [newTool, setNewTool] = useState('');
  const [newService, setNewService] = useState('');
  const [isSavingToSupabase, setIsSavingToSupabase] = useState(false);
  const [supabaseStatus, setSupabaseStatus] = useState<{ connected: boolean; message: string; tableExists: boolean } | null>(null);
  const [showSqlHelper, setShowSqlHelper] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);

  // Check Supabase connection on load
  useEffect(() => {
    supabaseService.checkConnection().then((res) => {
      setSupabaseStatus(res);
    });
  }, []);

  // Filtering
  const filteredProjects = projects.filter((p) => {
    const matchesCat =
      selectedCategoryFilter === 'all' || p.category.toLowerCase() === selectedCategoryFilter.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.industry.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCreateNew = () => {
    setCurrentProject({
      id: 'proj-' + Date.now(),
      title: '',
      category: 'Brand Identity',
      industry: 'Luxury & Lifestyle',
      year: '2024',
      clientCountry: 'United Kingdom',
      coverImage: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80',
      shortDescription: '',
      fullDescription: '',
      featured: false,
      order: projects.length + 1,
      galleryImages: [],
      caseStudy: {
        challenge: '',
        creativeDirection: '',
        designSolution: '',
        colorPalette: ['#1A1A1A', '#ECEBE4', '#9E8255', '#4A5568'],
      },
      toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
      servicesProvided: ['Brand Identity Design', 'Visual Guidelines'],
    });
    setAiError(null);
    setAiSuccessMessage(null);
    setIsEditing(true);
  };

  const handleEdit = (project: Project) => {
    setCurrentProject(JSON.parse(JSON.stringify(project)));
    setAiError(null);
    setAiSuccessMessage(null);
    setIsEditing(true);
  };

  const handleDuplicate = async (project: Project) => {
    const newProj: Project = {
      ...JSON.parse(JSON.stringify(project)),
      id: 'proj-' + Date.now(),
      title: `${project.title} (Copy)`,
      order: projects.length + 1,
    };
    setIsSavingToSupabase(true);
    const res = await storage.saveProjectToDB(newProj, projects);
    setIsSavingToSupabase(false);
    onSaveProjects(res.updatedProjects);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this project from the database?')) {
      setIsSavingToSupabase(true);
      const res = await storage.deleteProjectFromDB(id, projects);
      setIsSavingToSupabase(false);
      onSaveProjects(res.updatedProjects);
    }
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProject.title || !currentProject.coverImage) {
      alert('Please provide a project title and cover image.');
      return;
    }

    const fullProject = currentProject as Project;
    setIsSavingToSupabase(true);

    try {
      const res = await storage.saveProjectToDB(fullProject, projects);
      onSaveProjects(res.updatedProjects);
      setIsEditing(false);
    } catch (err: any) {
      alert('Save note: ' + (err.message || 'Saved locally'));
    } finally {
      setIsSavingToSupabase(false);
    }
  };

  const handlePushAllToSupabase = async () => {
    setIsSavingToSupabase(true);
    setSyncFeedback(null);
    try {
      const res = await supabaseService.seedAllProjects(projects);
      if (res.success) {
        setSyncFeedback(`Successfully synchronized all ${res.count} projects with Supabase Database!`);
        supabaseService.checkConnection().then(setSupabaseStatus);
      } else {
        setSyncFeedback(`Sync note: ${res.error || 'Check Supabase table structure'}`);
      }
    } catch (e: any) {
      setSyncFeedback('Sync error: ' + (e?.message || 'Check database connection'));
    } finally {
      setIsSavingToSupabase(false);
      setTimeout(() => setSyncFeedback(null), 5000);
    }
  };

  // Image file uploader with Supabase Storage upload or high-res data URL fallback
  const handleImageFileUpload = async (file: File, isCover = true) => {
    try {
      // 1. Try uploading to Supabase Storage bucket first
      const publicUrl = await uploadImageToSupabaseStorage(file, 'projects');

      if (publicUrl) {
        if (isCover) {
          setCurrentProject((prev) => ({ ...prev, coverImage: publicUrl }));
        } else {
          setCurrentProject((prev) => ({
            ...prev,
            galleryImages: [...(prev.galleryImages || []), publicUrl],
          }));
        }
        return;
      }

      // 2. Fallback to optimized high-res data URL
      const optimizedBase64 = await optimizeImageFile(file, 1920, 1920, 0.90);
      if (isCover) {
        setCurrentProject((prev) => ({ ...prev, coverImage: optimizedBase64 }));
      } else {
        setCurrentProject((prev) => ({
          ...prev,
          galleryImages: [...(prev.galleryImages || []), optimizedBase64],
        }));
      }
    } catch (err: any) {
      alert('Failed to process image file: ' + err.message);
    }
  };

  // AI Design Analyzer using Gemini 3.7 Flash
  const handleAnalyzeWithAI = async () => {
    if (!currentProject.coverImage) {
      setAiError('Please provide a cover image first so Gemini can visually analyze the work.');
      return;
    }

    setAiLoading(true);
    setAiError(null);
    setAiSuccessMessage(null);

    try {
      const response = await fetch('/api/gemini/analyze-design', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: currentProject.coverImage.startsWith('data:') ? currentProject.coverImage : undefined,
          imageUrl: !currentProject.coverImage.startsWith('data:') ? currentProject.coverImage : undefined,
          currentTitle: currentProject.title,
          currentCategory: currentProject.category,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || data.error || 'Failed to analyze design with Gemini');
      }

      const sug = data.suggestion;
      setCurrentProject((prev) => ({
        ...prev,
        title: sug.title || prev.title,
        category: sug.category || prev.category,
        industry: sug.industry || prev.industry,
        shortDescription: sug.shortDescription || prev.shortDescription,
        fullDescription: sug.detailedDescription || prev.fullDescription,
        year: sug.year || prev.year || '2024',
        caseStudy: {
          challenge: sug.challenge || prev.caseStudy?.challenge || '',
          creativeDirection: sug.creativeDirection || prev.caseStudy?.creativeDirection || '',
          designSolution: sug.designSolution || prev.caseStudy?.designSolution || '',
          colorPalette: sug.suggestedColorPalette || prev.caseStudy?.colorPalette || [],
        },
        toolsUsed: sug.toolsUsed || prev.toolsUsed,
        servicesProvided: sug.servicesProvided || prev.servicesProvided,
      }));

      setAiSuccessMessage('Gemini 3.7 Flash successfully analyzed the design and pre-filled the case study details!');
    } catch (err: any) {
      console.error(err);
      setAiError(
        err.message?.includes('NO_API_KEY')
          ? 'Gemini API key is not configured on the server. Please fill details manually or configure GEMINI_API_KEY.'
          : err.message || 'AI analysis request failed'
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Supabase Database Connection & Live Sync Card */}
      <div className="p-4 rounded-2xl bg-white border border-[#E5E0D7] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${supabaseStatus?.connected ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-amber-50 text-amber-600 border border-amber-200'}`}>
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#171717]">Supabase Database:</span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${supabaseStatus?.connected ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${supabaseStatus?.connected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                {supabaseStatus?.connected ? 'Live & Synced' : 'Connecting...'}
              </span>
            </div>
            <p className="text-[11px] text-[#6F6B63] mt-0.5">
              Connected Table: <code className="font-mono text-[#171717] bg-[#F7F4EE] px-1.5 py-0.5 rounded text-[10px]">projects</code> • Real-time synchronization active across all devices
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handlePushAllToSupabase}
            disabled={isSavingToSupabase}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F4EE] hover:bg-[#EFEAE1] border border-[#E5E0D7] text-[#171717] text-xs font-semibold transition-colors disabled:opacity-50"
            title="Push current list of projects directly into Supabase database"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#B59A6A] ${isSavingToSupabase ? 'animate-spin' : ''}`} />
            <span>{isSavingToSupabase ? 'Syncing...' : 'Push All to Supabase'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSqlHelper(!showSqlHelper)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F7F4EE] border border-[#E5E0D7] text-[#6F6B63] text-xs font-medium transition-colors"
          >
            <Code className="w-3.5 h-3.5" />
            <span>SQL Schema</span>
          </button>
        </div>
      </div>

      {/* Sync feedback message */}
      {syncFeedback && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{syncFeedback}</span>
        </div>
      )}

      {/* SQL Helper Modal / Collapse */}
      {showSqlHelper && (
        <div className="p-4 rounded-2xl bg-[#171717] text-[#F7F4EE] text-xs space-y-3 shadow-lg border border-[#262626]">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm text-[#B59A6A] flex items-center gap-1.5">
              <Code className="w-4 h-4" /> Supabase SQL Schema for `projects` table
            </span>
            <button
              onClick={() => setShowSqlHelper(false)}
              className="text-[#A39E93] hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[#A39E93] text-[11px]">
            If you haven't created the <code className="text-white">projects</code> table in your Supabase SQL editor yet, run this script once:
          </p>
          <pre className="p-3 rounded-xl bg-black/60 font-mono text-[10px] text-emerald-400 overflow-x-auto select-all">
{`CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  category_title TEXT,
  industry TEXT,
  year TEXT,
  client_region TEXT,
  cover_image TEXT,
  gallery_images JSONB DEFAULT '[]'::jsonb,
  short_description TEXT,
  full_description TEXT,
  problem_statement TEXT,
  solution TEXT,
  creative_direction TEXT,
  strategy_pillars JSONB DEFAULT '[]'::jsonb,
  software_used JSONB DEFAULT '[]'::jsonb,
  deliverables JSONB DEFAULT '[]'::jsonb,
  testimonial_snippet TEXT,
  featured BOOLEAN DEFAULT false,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read on projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow all actions on projects" ON projects FOR ALL USING (true);`}
          </pre>
        </div>
      )}

      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E0D7]">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#171717] tracking-tight">
            Portfolio Projects ({projects.length})
          </h3>
          <p className="text-xs text-[#6F6B63]">
            Manage projects, upload high-res graphics, configure case studies, or use Gemini AI for instant metadata extraction.
          </p>
        </div>

        <button
          id="btn-admin-add-project"
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-semibold text-xs hover:bg-[#262626] transition-all shadow-md active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#6F6B63] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search projects by title, industry..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#E5E0D7] text-xs text-[#171717] placeholder-[#6F6B63]/60 focus:outline-none focus:border-[#B59A6A]"
          />
        </div>

        <select
          value={selectedCategoryFilter}
          onChange={(e) => setSelectedCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white border border-[#E5E0D7] text-xs text-[#171717] focus:outline-none focus:border-[#B59A6A]"
        >
          <option value="all">All Categories ({projects.length})</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Projects List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map((p) => (
          <div
            key={p.id}
            className="group relative rounded-xl bg-white border border-[#E5E0D7] hover:border-[#B59A6A]/60 shadow-sm overflow-hidden transition-all flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] bg-[#F7F4EE] overflow-hidden">
                <img
                  src={p.coverImage}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 flex gap-1">
                  <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm text-[10px] font-medium text-white border border-white/10">
                    {p.category}
                  </span>
                  {p.featured && (
                    <span className="px-2 py-0.5 rounded bg-[#B59A6A] backdrop-blur-sm text-[10px] font-semibold text-[#171717] shadow-sm">
                      Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-4 space-y-1">
                <div className="text-[10px] text-[#6F6B63] uppercase tracking-wider">
                  {p.industry} • {p.year || '2024'}
                </div>
                <h4 className="text-sm font-bold text-[#171717] leading-tight truncate">
                  {p.title}
                </h4>
                <p className="text-xs text-[#6F6B63] line-clamp-2 leading-relaxed">
                  {p.shortDescription}
                </p>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="p-3 bg-[#F7F4EE] border-t border-[#E5E0D7] flex items-center justify-between gap-1">
              <button
                onClick={() => onPreviewProject(p)}
                title="Preview Case Study Modal"
                className="p-1.5 rounded-lg text-[#6F6B63] hover:text-[#171717] hover:bg-[#EFEAE1] transition-colors text-xs inline-flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleDuplicate(p)}
                  title="Duplicate Project"
                  className="p-1.5 rounded-lg text-[#6F6B63] hover:text-[#171717] hover:bg-[#EFEAE1] transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleEdit(p)}
                  title="Edit Project"
                  className="p-1.5 rounded-lg text-[#171717] hover:text-[#B59A6A] hover:bg-[#EFEAE1] transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleDelete(p.id)}
                  title="Delete Project"
                  className="p-1.5 rounded-lg text-[#6F6B63] hover:text-red-600 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Add Modal Drawer */}
      {isEditing && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
          <div className="w-full max-w-4xl bg-white border border-[#E5E0D7] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-[#171717]">
            {/* Header */}
            <div className="px-6 py-4 bg-[#F7F4EE] border-b border-[#E5E0D7] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#171717] flex items-center justify-center text-[#F7F4EE]">
                  <Edit2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#171717]">
                    {currentProject.id && projects.some((p) => p.id === currentProject.id)
                      ? 'Edit Portfolio Project'
                      : 'Create New Project'}
                  </h3>
                  <span className="text-xs text-[#6F6B63]">All fields update in real-time</span>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-lg bg-[#EFEAE1] text-[#6F6B63] hover:text-[#171717]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Form Content */}
            <form onSubmit={handleSaveForm} className="p-6 overflow-y-auto space-y-6 text-xs flex-1">
              {/* AI Auto-Fill Helper Banner */}
              <div className="p-4 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[#171717] font-bold text-xs">
                    <Sparkles className="w-4 h-4 text-[#B59A6A]" />
                    <span>Gemini 3.7 Flash AI Project Assistant</span>
                  </div>
                  <p className="text-[#6F6B63] text-[11px]">
                    Have an image? Gemini can analyze typography, colors, and layout to draft realistic title, case study challenge, solution, and tags!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAnalyzeWithAI}
                  disabled={aiLoading}
                  className="px-4 py-2 rounded-lg bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] transition-colors flex items-center gap-2 disabled:opacity-50 flex-shrink-0 cursor-pointer"
                >
                  {aiLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Analyzing Graphic...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-[#B59A6A]" />
                      <span>Analyze with Gemini AI</span>
                    </>
                  )}
                </button>
              </div>

              {aiError && (
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs">
                  {aiError}
                </div>
              )}

              {aiSuccessMessage && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs">
                  {aiSuccessMessage}
                </div>
              )}

              {/* Basic Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[#6F6B63] font-semibold uppercase tracking-wider text-[10px]">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={currentProject.title || ''}
                    onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                    placeholder="e.g. AURA Botanicals — Luxury Skincare Identity"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] focus:outline-none focus:border-[#B59A6A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#6F6B63] font-semibold uppercase tracking-wider text-[10px]">
                    Category (Exact 7 Disciplines) *
                  </label>
                  <select
                    value={currentProject.category || 'Brand Identity'}
                    onChange={(e) =>
                      setCurrentProject({
                        ...currentProject,
                        category: e.target.value as CategoryType,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] focus:outline-none focus:border-[#B59A6A]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[#6F6B63] font-semibold uppercase tracking-wider text-[10px]">
                    Industry Domain
                  </label>
                  <input
                    type="text"
                    value={currentProject.industry || ''}
                    onChange={(e) => setCurrentProject({ ...currentProject, industry: e.target.value })}
                    placeholder="e.g. Luxury Skincare, SaaS, Architecture"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] focus:outline-none focus:border-[#B59A6A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[#6F6B63] font-semibold uppercase tracking-wider text-[10px]">
                      Year
                    </label>
                    <input
                      type="text"
                      value={currentProject.year || '2024'}
                      onChange={(e) => setCurrentProject({ ...currentProject, year: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] focus:outline-none focus:border-[#B59A6A]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#6F6B63] font-semibold uppercase tracking-wider text-[10px]">
                      Client Region
                    </label>
                    <input
                      type="text"
                      value={currentProject.clientCountry || 'United Kingdom'}
                      onChange={(e) =>
                        setCurrentProject({ ...currentProject, clientCountry: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] focus:outline-none focus:border-[#B59A6A]"
                    />
                  </div>
                </div>
              </div>

              {/* Cover Image Uploader & URL input */}
              <div className="space-y-2 p-4 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7]">
                <label className="text-[#171717] font-semibold uppercase tracking-wider text-[10px] block">
                  Primary Cover Graphic *
                </label>

                <div className="flex flex-col sm:flex-row gap-3 items-start">
                  {currentProject.coverImage && (
                    <div className="w-32 h-20 rounded-lg overflow-hidden bg-white border border-[#E5E0D7] flex-shrink-0">
                      <img
                        src={currentProject.coverImage}
                        alt="Cover Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex-1 space-y-2 w-full">
                    <input
                      type="text"
                      value={currentProject.coverImage || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, coverImage: e.target.value })}
                      placeholder="Paste image URL (Unsplash or direct image URL)..."
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] text-xs"
                    />

                    <div className="flex items-center gap-2">
                      <label className="px-3 py-1.5 rounded-lg bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] cursor-pointer transition-colors inline-flex items-center gap-1.5 text-xs">
                        <Upload className="w-3.5 h-3.5 text-[#B59A6A]" />
                        <span>Upload Cover (Auto-optimized)</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleImageFileUpload(file, true);
                          }}
                        />
                      </label>
                      <span className="text-[10px] text-[#6F6B63]">
                        PNG / JPG (Resized automatically to save storage)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gallery Images (Up to 9 Additional Gallery Images - Max 10 Total) */}
              <div className="space-y-3 p-4 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-[#B59A6A]" />
                    <label className="text-[#171717] font-semibold uppercase tracking-wider text-[10px]">
                      Gallery Images ({currentProject.galleryImages?.length || 0}/9 Additional • Total: {1 + (currentProject.galleryImages?.length || 0)}/10)
                    </label>
                  </div>
                  <span className="text-[10px] text-[#6F6B63]">
                    Supports up to 10 total images per project
                  </span>
                </div>

                {/* Gallery thumbnails grid */}
                {(currentProject.galleryImages && currentProject.galleryImages.length > 0) && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-1">
                    {currentProject.galleryImages.map((imgUrl, gIdx) => (
                      <div
                        key={gIdx}
                        className="relative group rounded-lg overflow-hidden bg-white border border-[#E5E0D7] aspect-[4/3]"
                      >
                        <img
                          src={imgUrl}
                          alt={`Gallery ${gIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 p-1">
                          <button
                            type="button"
                            onClick={() => {
                              const updated = [...(currentProject.galleryImages || [])];
                              updated.splice(gIdx, 1);
                              setCurrentProject({ ...currentProject, galleryImages: updated });
                            }}
                            className="p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors shadow"
                            title="Remove Image"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-mono text-white">
                          #{gIdx + 2}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add new gallery image */}
                {(!currentProject.galleryImages || currentProject.galleryImages.length < 9) && (
                  <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#E5E0D7]">
                    <input
                      type="text"
                      value={newGalleryUrl}
                      onChange={(e) => setNewGalleryUrl(e.target.value)}
                      placeholder="Paste gallery image URL..."
                      className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] text-xs"
                    />

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (newGalleryUrl.trim()) {
                            setCurrentProject({
                              ...currentProject,
                              galleryImages: [
                                ...(currentProject.galleryImages || []),
                                newGalleryUrl.trim(),
                              ],
                            });
                            setNewGalleryUrl('');
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] text-xs font-semibold"
                      >
                        + Add Image URL
                      </button>

                      <label className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#EFEAE1] border border-[#E5E0D7] text-[#171717] cursor-pointer transition-colors inline-flex items-center gap-1 text-xs">
                        <Upload className="w-3.5 h-3.5 text-[#B59A6A]" />
                        <span>Upload File</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleImageFileUpload(file, false);
                          }}
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Short & Detailed Descriptions */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[#6F6B63] font-semibold uppercase tracking-wider text-[10px]">
                    Card Short Description (1-2 sentences)
                  </label>
                  <textarea
                    rows={2}
                    value={currentProject.shortDescription || ''}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, shortDescription: e.target.value })
                    }
                    placeholder="Concise overview of the design outcome..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] focus:outline-none focus:border-[#B59A6A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#6F6B63] font-semibold uppercase tracking-wider text-[10px]">
                    Case Study Full Description
                  </label>
                  <textarea
                    rows={3}
                    value={currentProject.fullDescription || ''}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, fullDescription: e.target.value })
                    }
                    placeholder="Extended narrative explaining the design execution..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F4EE] border border-[#E5E0D7] text-[#171717] focus:outline-none focus:border-[#B59A6A]"
                  />
                </div>
              </div>

              {/* Case Study Deep-Dive Section */}
              <div className="space-y-3 p-4 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7]">
                <h4 className="text-[#171717] font-bold uppercase tracking-wider text-[11px] flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#B59A6A]" />
                  <span>Case Study Strategy (The 3 Pillars)</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[#6F6B63] font-medium text-[10px]">01. The Challenge</label>
                    <textarea
                      rows={3}
                      value={currentProject.caseStudy?.challenge || ''}
                      onChange={(e) =>
                        setCurrentProject({
                          ...currentProject,
                          caseStudy: {
                            ...(currentProject.caseStudy || {}),
                            challenge: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                      placeholder="Design problem..."
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#6F6B63] font-medium text-[10px]">
                      02. Creative Direction
                    </label>
                    <textarea
                      rows={3}
                      value={currentProject.caseStudy?.creativeDirection || ''}
                      onChange={(e) =>
                        setCurrentProject({
                          ...currentProject,
                          caseStudy: {
                            ...(currentProject.caseStudy || {}),
                            creativeDirection: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                      placeholder="Aesthetic philosophy..."
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[#6F6B63] font-medium text-[10px]">03. Design Solution</label>
                    <textarea
                      rows={3}
                      value={currentProject.caseStudy?.designSolution || ''}
                      onChange={(e) =>
                        setCurrentProject({
                          ...currentProject,
                          caseStudy: {
                            ...(currentProject.caseStudy || {}),
                            designSolution: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5E0D7] text-[#171717]"
                      placeholder="Tangible output..."
                    />
                  </div>
                </div>

                {/* Color Palette Swatches */}
                <div className="pt-2 space-y-2">
                  <label className="text-[#6F6B63] font-semibold text-[10px] uppercase">
                    Color Palette (HEX Codes)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {(currentProject.caseStudy?.colorPalette || []).map((hex, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#E5E0D7]"
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="font-mono text-[11px] text-[#171717]">{hex}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const newColors = [...(currentProject.caseStudy?.colorPalette || [])];
                            newColors.splice(i, 1);
                            setCurrentProject({
                              ...currentProject,
                              caseStudy: {
                                ...(currentProject.caseStudy || {}),
                                colorPalette: newColors,
                              },
                            });
                          }}
                          className="text-[#6F6B63] hover:text-red-500 ml-1"
                        >
                          ×
                        </button>
                      </div>
                    ))}

                    <div className="flex items-center gap-1">
                      <input
                        type="color"
                        value={newColorHex}
                        onChange={(e) => setNewColorHex(e.target.value)}
                        className="w-7 h-7 rounded bg-transparent border-0 cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newColorHex) {
                            const existing = currentProject.caseStudy?.colorPalette || [];
                            setCurrentProject({
                              ...currentProject,
                              caseStudy: {
                                ...(currentProject.caseStudy || {}),
                                colorPalette: [...existing, newColorHex.toUpperCase()],
                              },
                            });
                          }
                        }}
                        className="px-2.5 py-1 rounded bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] text-[11px]"
                      >
                        + Add HEX
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tools & Deliverables Tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Tools */}
                <div className="space-y-2 p-4 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7]">
                  <label className="text-[#171717] font-semibold uppercase tracking-wider text-[10px]">
                    Tools Used
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {(currentProject.toolsUsed || []).map((t, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white text-[#171717] border border-[#E5E0D7] text-xs"
                      >
                        <span>{t}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...(currentProject.toolsUsed || [])];
                            updated.splice(idx, 1);
                            setCurrentProject({ ...currentProject, toolsUsed: updated });
                          }}
                          className="hover:text-red-500"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Adobe Illustrator"
                      value={newTool}
                      onChange={(e) => setNewTool(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newTool.trim()) {
                          setCurrentProject({
                            ...currentProject,
                            toolsUsed: [...(currentProject.toolsUsed || []), newTool.trim()],
                          });
                          setNewTool('');
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] text-xs"
                    >
                      Add Tool
                    </button>
                  </div>
                </div>

                {/* Services Provided */}
                <div className="space-y-2 p-4 rounded-xl bg-[#F7F4EE] border border-[#E5E0D7]">
                  <label className="text-[#171717] font-semibold uppercase tracking-wider text-[10px]">
                    Deliverables / Services
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {(currentProject.servicesProvided || []).map((s, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white text-[#171717] border border-[#E5E0D7] text-xs"
                      >
                        <span>{s}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...(currentProject.servicesProvided || [])];
                            updated.splice(idx, 1);
                            setCurrentProject({ ...currentProject, servicesProvided: updated });
                          }}
                          className="hover:text-red-500"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Logo Vector Guidelines"
                      value={newService}
                      onChange={(e) => setNewService(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-[#E5E0D7] text-[#171717] text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newService.trim()) {
                          setCurrentProject({
                            ...currentProject,
                            servicesProvided: [
                              ...(currentProject.servicesProvided || []),
                              newService.trim(),
                            ],
                          });
                          setNewService('');
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#171717] hover:bg-[#262626] text-[#F7F4EE] text-xs"
                    >
                      Add Service
                    </button>
                  </div>
                </div>
              </div>

              {/* Toggles (Featured) */}
              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentProject.featured || false}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, featured: e.target.checked })
                    }
                    className="w-4 h-4 rounded bg-[#F7F4EE] border-[#E5E0D7]"
                  />
                  <span className="text-[#171717] font-medium text-xs">Feature on Homepage Spotlight</span>
                </label>
              </div>

              {/* Footer Actions */}
              <div className="pt-6 border-t border-[#E5E0D7] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2.5 rounded-xl border border-[#E5E0D7] text-[#6F6B63] hover:text-[#171717] text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#171717] text-[#F7F4EE] font-bold text-xs hover:bg-[#262626] shadow-md cursor-pointer"
                >
                  Save Project Case Study
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
