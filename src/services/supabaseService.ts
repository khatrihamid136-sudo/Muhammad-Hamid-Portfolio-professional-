import { supabase, mapProjectToRow, mapRowToProject } from '../lib/supabase';
import { Project } from '../types';
import { INITIAL_PROJECTS } from '../data/defaultData';

export const supabaseService = {
  /**
   * Fetches all projects directly from Supabase `projects` table.
   * If table has records, returns them sorted by order.
   * If table is empty or query fails (e.g. table not created yet), falls back to initial projects.
   */
  async getProjects(): Promise<{ data: Project[]; fromSupabase: boolean; error?: string }> {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('order', { ascending: true });

      if (error) {
        console.warn('Supabase getProjects notice:', error.message);
        return { data: INITIAL_PROJECTS, fromSupabase: false, error: error.message };
      }

      if (data && data.length > 0) {
        const mapped = data.map(mapRowToProject);
        return { data: mapped, fromSupabase: true };
      }

      // Table is empty, return initial projects
      return { data: INITIAL_PROJECTS, fromSupabase: true };
    } catch (err: any) {
      console.warn('Error fetching projects from Supabase:', err);
      return { data: INITIAL_PROJECTS, fromSupabase: false, error: err?.message };
    }
  },

  /**
   * Saves or updates a single project in Supabase `projects` table.
   */
  async saveProject(project: Project): Promise<{ success: boolean; error?: string }> {
    try {
      const row = mapProjectToRow(project);
      const { error } = await supabase.from('projects').upsert(row, { onConflict: 'id' });

      if (error) {
        console.error('Supabase saveProject error:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (err: any) {
      console.error('Error saving project to Supabase:', err);
      return { success: false, error: err?.message || 'Failed to save project to Supabase' };
    }
  },

  /**
   * Deletes a project from Supabase `projects` table.
   */
  async deleteProject(projectId: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase.from('projects').delete().eq('id', projectId);

      if (error) {
        console.error('Supabase deleteProject error:', error);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (err: any) {
      console.error('Error deleting project from Supabase:', err);
      return { success: false, error: err?.message || 'Failed to delete project' };
    }
  },

  /**
   * Seeds all initial projects to Supabase `projects` table.
   */
  async seedAllProjects(projects: Project[] = INITIAL_PROJECTS): Promise<{ success: boolean; count: number; error?: string }> {
    try {
      const rows = projects.map(mapProjectToRow);
      const { error } = await supabase.from('projects').upsert(rows, { onConflict: 'id' });

      if (error) {
        console.error('Supabase seed error:', error);
        return { success: false, count: 0, error: error.message };
      }

      return { success: true, count: rows.length };
    } catch (err: any) {
      console.error('Error seeding projects to Supabase:', err);
      return { success: false, count: 0, error: err?.message };
    }
  },

  /**
   * Subscribes to real-time changes on the `projects` table.
   */
  subscribeToProjects(onUpdate: () => void) {
    try {
      const channel = supabase
        .channel('realtime-projects')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'projects' },
          () => {
            onUpdate();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } catch (err) {
      console.warn('Realtime subscription not available:', err);
      return () => {};
    }
  },

  /**
   * Checks live connection to Supabase.
   */
  async checkConnection(): Promise<{ connected: boolean; message: string; tableExists: boolean }> {
    try {
      const { data, error } = await supabase.from('projects').select('id').limit(1);
      if (error) {
        if (error.code === '42P01' || error.message.includes('does not exist')) {
          return {
            connected: true,
            message: 'Connected to Supabase, but `projects` table needs to be created.',
            tableExists: false,
          };
        }
        return {
          connected: false,
          message: error.message,
          tableExists: false,
        };
      }
      return {
        connected: true,
        message: 'Connected to Supabase `projects` table (Live & Real-time)',
        tableExists: true,
      };
    } catch (err: any) {
      return {
        connected: false,
        message: err?.message || 'Connection failed',
        tableExists: false,
      };
    }
  },
};
