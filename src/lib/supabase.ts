import { createClient } from '@supabase/supabase-js';
import { Project, CategoryType, CaseStudy } from '../types';

const env = (import.meta as any).env || {};
const supabaseUrl =
  env.VITE_SUPABASE_URL || 'https://yqtkohtvnefbhtbaflnz.supabase.co';
const supabaseAnonKey =
  env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlxdGtvaHR2bmVmYmh0YmFmbG56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgxNzQ3MTYsImV4cCI6MjEwMzc1MDcxNn0.rqhPlZSsLwY-P6HeU3Avv4rCNPiyDyG5wvUQfovt4iY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Normalizes a raw Supabase row into our frontend Project type.
 */
export function mapRowToProject(row: any): Project {
  if (!row) return {} as Project;

  const rawCaseStudy = row.case_study || row.caseStudy;
  const caseStudyObj: CaseStudy = typeof rawCaseStudy === 'string'
    ? (() => {
        try {
          return JSON.parse(rawCaseStudy);
        } catch {
          return {
            overview: row.short_description || row.shortDescription || '',
            challenge: row.problem_statement || row.challenge || '',
            creativeDirection: row.creative_direction || row.creativeDirection || '',
            designSolution: row.solution || row.designSolution || '',
            colorPalette: [],
            deliverables: [],
          };
        }
      })()
    : (rawCaseStudy || {
        overview: row.short_description || row.shortDescription || '',
        challenge: row.problem_statement || row.challenge || '',
        creativeDirection: row.creative_direction || row.creativeDirection || '',
        designSolution: row.solution || row.designSolution || '',
        colorPalette: [],
        deliverables: [],
      });

  const parseArray = (val: any): string[] => {
    if (Array.isArray(val)) return val;
    if (typeof val === 'string') {
      try {
        const p = JSON.parse(val);
        if (Array.isArray(p)) return p;
      } catch {}
      return val.split(',').map((s) => s.trim()).filter(Boolean);
    }
    return [];
  };

  return {
    id: String(row.id || ''),
    title: row.title || 'Untitled Project',
    category: (row.category || 'Brand Identity') as CategoryType,
    industry: row.industry || 'Brand Design',
    shortDescription: row.short_description || row.shortDescription || '',
    fullDescription: row.full_description || row.fullDescription || '',
    featured: Boolean(row.featured),
    order: typeof row.order === 'number' ? row.order : 0,
    year: String(row.year || new Date().getFullYear()),
    coverImage: row.cover_image || row.coverImage || '',
    galleryImages: parseArray(row.gallery_images || row.galleryImages),
    servicesProvided: parseArray(row.services_provided || row.servicesProvided),
    toolsUsed: parseArray(row.tools_used || row.toolsUsed),
    caseStudy: caseStudyObj,
    clientCountry: row.client_country || row.clientCountry || 'Global',
    aspectRatio: row.aspect_ratio || row.aspectRatio || 'video',
  };
}

/**
 * Converts a Project interface into database row format.
 */
export function mapProjectToRow(project: Project): Record<string, any> {
  return {
    id: project.id,
    title: project.title,
    category: project.category,
    industry: project.industry || '',
    short_description: project.shortDescription || '',
    full_description: project.fullDescription || '',
    featured: Boolean(project.featured),
    order: Number(project.order || 0),
    year: project.year || String(new Date().getFullYear()),
    cover_image: project.coverImage || '',
    gallery_images: project.galleryImages || [],
    services_provided: project.servicesProvided || [],
    tools_used: project.toolsUsed || [],
    case_study: project.caseStudy || {},
    client_country: project.clientCountry || 'Global',
    aspect_ratio: project.aspectRatio || 'video',
    updated_at: new Date().toISOString(),
  };
}

/**
 * Uploads an image file to Supabase Storage bucket 'portfolio' if available,
 * or returns null so the caller can fall back to optimized data URL / direct URL.
 */
export async function uploadImageToSupabaseStorage(
  file: File,
  folder = 'projects'
): Promise<string | null> {
  try {
    const fileExt = file.name.split('.').pop() || 'jpg';
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('portfolio')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (error) {
      console.warn('Supabase storage upload error, using local direct URL', error);
      return null;
    }

    const { data: publicData } = supabase.storage
      .from('portfolio')
      .getPublicUrl(data.path);

    return publicData.publicUrl || null;
  } catch (err) {
    console.warn('Supabase storage unavailable or unconfigured:', err);
    return null;
  }
}
