import {
  CategoryInfo,
  Project,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_SITE_SETTINGS,
  INITIAL_TESTIMONIALS,
} from '../data/defaultData';
import { supabaseService } from '../services/supabaseService';
import { uploadImageToSupabaseStorage } from '../lib/supabase';

const SETTINGS_KEY = 'mh_portfolio_settings_v2';
const PROJECTS_KEY = 'mh_portfolio_projects_v2';
const CATEGORIES_KEY = 'mh_portfolio_categories_v2';
const SERVICES_KEY = 'mh_portfolio_services_v2';
const TESTIMONIALS_KEY = 'mh_portfolio_testimonials_v2';
const AUTH_KEY = 'mh_admin_auth_session';

export const storage = {
  getSettings(): SiteSettings {
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        // Ensure graphic design software suite is up to date without video editing tools
        if (parsed?.about?.tools) {
          const videoTools = ['After Effects', 'Cinema 4D', 'Premiere Pro', 'DaVinci Resolve', 'CapCut'];
          parsed.about.tools = parsed.about.tools.filter(
            (t: string) => !videoTools.some((vt) => t.toLowerCase().includes(vt.toLowerCase()))
          );
          if (parsed.about.tools.length === 0) {
            parsed.about.tools = INITIAL_SITE_SETTINGS.about.tools;
          }
        }
        return {
          ...INITIAL_SITE_SETTINGS,
          ...parsed,
          stats: {
            ...INITIAL_SITE_SETTINGS.stats,
            ...(parsed.stats || {}),
          },
          about: {
            ...INITIAL_SITE_SETTINGS.about,
            ...(parsed.about || {}),
          },
          contact: {
            ...INITIAL_SITE_SETTINGS.contact,
            ...(parsed.contact || {}),
          },
          clientProblems: parsed.clientProblems || INITIAL_SITE_SETTINGS.clientProblems,
        };
      }
    } catch (e) {
      console.warn('Failed to parse settings from localStorage', e);
    }
    return INITIAL_SITE_SETTINGS;
  },

  saveSettings(settings: SiteSettings): void {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings to localStorage', e);
    }
  },

  getProjects(): Project[] {
    try {
      const data = localStorage.getItem(PROJECTS_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to parse projects from localStorage', e);
    }
    return INITIAL_PROJECTS;
  },

  saveProjects(projects: Project[]): void {
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
      // Background async push to Supabase table
      supabaseService.seedAllProjects(projects).catch((err) => {
        console.warn('Background Supabase sync notice:', err);
      });
    } catch (e) {
      console.error('Failed to save projects cache', e);
    }
  },

  /**
   * Async method to fetch directly from Supabase database `projects` table.
   * Also keeps local cache warm for instant first paint.
   */
  async fetchProjectsFromDB(): Promise<Project[]> {
    const res = await supabaseService.getProjects();
    if (res.data && res.data.length > 0) {
      try {
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(res.data));
      } catch (err) {
        console.warn('Cache write failed', err);
      }
      return res.data;
    }
    return this.getProjects();
  },

  /**
   * Saves a single project directly to Supabase DB and updates local cache.
   */
  async saveProjectToDB(project: Project, currentProjects: Project[]): Promise<{ success: boolean; updatedProjects: Project[]; error?: string }> {
    const exists = currentProjects.some((p) => p.id === project.id);
    const updatedProjects = exists
      ? currentProjects.map((p) => (p.id === project.id ? project : p))
      : [project, ...currentProjects];

    // 1. Save to Supabase `projects` table
    const result = await supabaseService.saveProject(project);

    // 2. Cache updated list locally
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(updatedProjects));
    } catch (err) {
      console.warn('Cache write notice:', err);
    }

    return {
      success: result.success,
      updatedProjects,
      error: result.error,
    };
  },

  /**
   * Deletes a project directly from Supabase DB and updates local cache.
   */
  async deleteProjectFromDB(projectId: string, currentProjects: Project[]): Promise<{ success: boolean; updatedProjects: Project[]; error?: string }> {
    const updatedProjects = currentProjects.filter((p) => p.id !== projectId);
    
    // 1. Delete from Supabase `projects` table
    const result = await supabaseService.deleteProject(projectId);

    // 2. Cache updated list locally
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(updatedProjects));
    } catch (err) {
      console.warn('Cache write notice:', err);
    }

    return {
      success: result.success,
      updatedProjects,
      error: result.error,
    };
  },

  getCategories(): CategoryInfo[] {
    try {
      const data = localStorage.getItem(CATEGORIES_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to parse categories from localStorage', e);
    }
    return INITIAL_CATEGORIES;
  },

  saveCategories(categories: CategoryInfo[]): void {
    try {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    } catch (e) {
      console.error('Failed to save categories to localStorage', e);
    }
  },

  getServices(): ServiceItem[] {
    try {
      const data = localStorage.getItem(SERVICES_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to parse services from localStorage', e);
    }
    return INITIAL_SERVICES;
  },

  saveServices(services: ServiceItem[]): void {
    try {
      localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
    } catch (e) {
      console.error('Failed to save services to localStorage', e);
    }
  },

  getTestimonials(): Testimonial[] {
    try {
      const data = localStorage.getItem(TESTIMONIALS_KEY);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to parse testimonials from localStorage', e);
    }
    return INITIAL_TESTIMONIALS;
  },

  saveTestimonials(testimonials: Testimonial[]): void {
    try {
      localStorage.setItem(TESTIMONIALS_KEY, JSON.stringify(testimonials));
    } catch (e) {
      console.error('Failed to save testimonials to localStorage', e);
    }
  },

  // Authentication state
  checkAdminAuth(): boolean {
    try {
      const auth = sessionStorage.getItem(AUTH_KEY) || localStorage.getItem(AUTH_KEY);
      if (auth) {
        const parsed = JSON.parse(auth);
        return parsed?.authenticated === true;
      }
    } catch (e) {
      console.warn('Auth check error', e);
    }
    return false;
  },

  setAdminAuth(authenticated: boolean): void {
    try {
      if (authenticated) {
        const session = JSON.stringify({ authenticated: true, timestamp: Date.now() });
        sessionStorage.setItem(AUTH_KEY, session);
        localStorage.setItem(AUTH_KEY, session);
      } else {
        sessionStorage.removeItem(AUTH_KEY);
        localStorage.removeItem(AUTH_KEY);
      }
    } catch (e) {
      console.error('Failed to update auth status', e);
    }
  },

  // Full backup & restore
  exportFullBackup(): string {
    const backup = {
      version: '1.0',
      timestamp: new Date().toISOString(),
      settings: this.getSettings(),
      projects: this.getProjects(),
      categories: this.getCategories(),
      services: this.getServices(),
      testimonials: this.getTestimonials(),
    };
    return JSON.stringify(backup, null, 2);
  },

  importFullBackup(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.settings) this.saveSettings(parsed.settings);
      if (parsed.projects && Array.isArray(parsed.projects)) this.saveProjects(parsed.projects);
      if (parsed.categories && Array.isArray(parsed.categories)) this.saveCategories(parsed.categories);
      if (parsed.services && Array.isArray(parsed.services)) this.saveServices(parsed.services);
      if (parsed.testimonials && Array.isArray(parsed.testimonials)) this.saveTestimonials(parsed.testimonials);
      return true;
    } catch (e) {
      console.error('Backup import error', e);
      return false;
    }
  },

  resetToDefaults(): void {
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(PROJECTS_KEY);
    localStorage.removeItem(CATEGORIES_KEY);
    localStorage.removeItem(SERVICES_KEY);
    localStorage.removeItem(TESTIMONIALS_KEY);
  },
};

/**
 * Optimizes an uploaded File by resizing it client-side before converting to base64
 * to conserve browser localStorage space.
 */
export async function optimizeImageFile(
  file: File,
  maxWidth = 1600,
  maxHeight = 1600,
  quality = 0.85
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const image = new Image();
      image.onload = () => {
        let width = image.width;
        let height = image.height;

        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(readerEvent.target?.result as string);
          return;
        }

        ctx.drawImage(image, 0, 0, width, height);
        const dataUrl = canvas.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', quality);
        resolve(dataUrl);
      };
      image.onerror = () => reject(new Error('Failed to load image file for optimization'));
      image.src = readerEvent.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}
