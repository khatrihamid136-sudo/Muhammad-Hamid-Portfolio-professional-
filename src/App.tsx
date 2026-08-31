import React, { useState, useEffect, useCallback } from 'react';
import {
  CategoryInfo,
  Project,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from './types';
import { storage } from './utils/storage';
import { supabaseService } from './services/supabaseService';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import { ClientProblemsSolved } from './components/ClientProblemsSolved';
import { About } from './components/About';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

export default function App() {
  // Core application state loaded from local storage & Supabase
  const [settings, setSettings] = useState<SiteSettings>(() => storage.getSettings());
  const [projects, setProjects] = useState<Project[]>(() => storage.getProjects());
  const [categories, setCategories] = useState<CategoryInfo[]>(() => storage.getCategories());
  const [services, setServices] = useState<ServiceItem[]>(() => storage.getServices());
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => storage.getTestimonials());
  const [isSupabaseSynced, setIsSupabaseSynced] = useState<boolean>(false);

  // View and navigation state
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    storage.checkAdminAuth()
  );

  // Real-time Supabase Fetch & Listener
  useEffect(() => {
    let isMounted = true;

    const loadProjectsFromSupabase = async () => {
      try {
        const fetched = await storage.fetchProjectsFromDB();
        if (isMounted && fetched && fetched.length > 0) {
          setProjects(fetched);
          setIsSupabaseSynced(true);
        }
      } catch (e) {
        console.warn('Initial Supabase fetch note:', e);
      }
    };

    loadProjectsFromSupabase();

    // Subscribe to realtime database changes
    const unsubscribe = supabaseService.subscribeToProjects(() => {
      if (isMounted) {
        storage.fetchProjectsFromDB().then((updated) => {
          if (isMounted && updated) {
            setProjects(updated);
          }
        });
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // Sync route hashes (e.g. #work, #services, #contact)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'admin') {
        setIsAdminView(true);
      } else if (hash && hash !== '') {
        setIsAdminView(false);
        handleNavigate(hash);
      } else if (!hash) {
        setIsAdminView(false);
      }
    };

    // If there is a section hash (like #work), scroll to it, but don't trap in admin on cold reload
    if (window.location.hash) {
      const initialHash = window.location.hash.replace('#', '').toLowerCase();
      if (initialHash === 'admin') {
        // Clean URL hash so refreshing always lands on the homepage
        window.history.replaceState(null, '', window.location.pathname);
        setIsAdminView(false);
      } else if (initialHash) {
        handleNavigate(initialHash);
      }
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Intersection observer to track active section during scroll
  useEffect(() => {
    if (isAdminView) return;

    const sectionIds = ['home', 'work', 'services', 'solutions', 'about', 'testimonials', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAdminView]);

  const handleNavigate = (sectionId: string) => {
    if (isAdminView) {
      setIsAdminView(false);
    }
    setActiveSection(sectionId);

    const performScroll = () => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        try {
          history.replaceState(null, '', '#home');
        } catch (e) {}
        return;
      }

      const element = document.getElementById(sectionId);
      if (element) {
        const navHeader = document.getElementById('main-navbar');
        const headerHeight = navHeader ? navHeader.offsetHeight : 70;
        
        // Find the inner title/heading element for exact visual alignment
        const headerElement = element.querySelector('h2, [data-section-header], .max-w-3xl') || element;
        const rect = headerElement.getBoundingClientRect();
        const absoluteTop = rect.top + window.pageYOffset;
        
        // Position with a comfortable 20px breathing room right beneath the fixed header
        const targetScrollTop = Math.max(0, absoluteTop - headerHeight - 20);

        window.scrollTo({
          top: targetScrollTop,
          behavior: 'smooth',
        });

        try {
          history.replaceState(null, '', `#${sectionId}`);
        } catch (e) {}
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    // Trigger immediately and also shortly after mobile drawer closes
    performScroll();
    setTimeout(performScroll, 50);
    setTimeout(performScroll, 180);
  };

  // State update handlers that automatically persist to localStorage
  const handleSaveSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    storage.saveSettings(newSettings);
  };

  const handleSaveProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    storage.saveProjects(newProjects);
  };

  const handleSaveCategories = (newCategories: CategoryInfo[]) => {
    setCategories(newCategories);
    storage.saveCategories(newCategories);
  };

  const handleSaveServices = (newServices: ServiceItem[]) => {
    setServices(newServices);
    storage.saveServices(newServices);
  };

  const handleSaveTestimonials = (newTestimonials: Testimonial[]) => {
    setTestimonials(newTestimonials);
    storage.saveTestimonials(newTestimonials);
  };

  // Auth handlers
  const handleAdminLogin = (password: string): boolean => {
    if (password === 'admin123') {
      setIsAdminAuthenticated(true);
      storage.setAdminAuth(true);
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    storage.setAdminAuth(false);
    setIsAdminView(false);
    window.history.replaceState(null, '', window.location.pathname);
  };

  const handleExportBackup = () => {
    const backupJson = storage.exportFullBackup();
    const blob = new Blob([backupJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `muhammad-hamid-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (jsonStr: string): boolean => {
    const success = storage.importFullBackup(jsonStr);
    if (success) {
      setSettings(storage.getSettings());
      setProjects(storage.getProjects());
      setCategories(storage.getCategories());
      setServices(storage.getServices());
      setTestimonials(storage.getTestimonials());
    }
    return success;
  };

  const handleResetDefaults = () => {
    storage.resetToDefaults();
    setSettings(storage.getSettings());
    setProjects(storage.getProjects());
    setCategories(storage.getCategories());
    setServices(storage.getServices());
    setTestimonials(storage.getTestimonials());
  };

  // If Admin View is active
  if (isAdminView) {
    if (!isAdminAuthenticated) {
      return (
        <AdminLogin
          onLogin={handleAdminLogin}
          onBackToSite={() => {
            setIsAdminView(false);
            window.history.replaceState(null, '', window.location.pathname);
          }}
        />
      );
    }

    return (
      <AdminDashboard
        settings={settings}
        projects={projects}
        categories={categories}
        services={services}
        testimonials={testimonials}
        onSaveSettings={handleSaveSettings}
        onSaveProjects={handleSaveProjects}
        onSaveCategories={handleSaveCategories}
        onSaveServices={handleSaveServices}
        onSaveTestimonials={handleSaveTestimonials}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
        onResetDefaults={handleResetDefaults}
        onLogout={handleAdminLogout}
        onBackToSite={() => {
          setIsAdminView(false);
          window.history.replaceState(null, '', window.location.pathname);
        }}
        onPreviewProject={(proj) => setSelectedProject(proj)}
      />
    );
  }

  // Public Facing Website
  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#171717] selection:bg-[#B59A6A] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Top Fixed Navigation */}
      <Navbar
        settings={settings}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero settings={settings} onNavigate={handleNavigate} />

        {/* Verified Portfolio Statistics */}
        <Stats stats={settings.stats} />

        {/* Portfolio & Case Studies (Exact 7 Categories) */}
        <Portfolio
          projects={projects}
          categories={categories}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* Core Creative Services */}
        <Services services={services} />

        {/* Real-World Client Problems Solved & Commercial Impact */}
        <ClientProblemsSolved
          onNavigateToContact={() => handleNavigate('contact')}
        />

        {/* Capabilities & Software Tool Suite */}
        <About
          about={settings.about}
          settings={settings}
          onNavigateToContact={() => handleNavigate('contact')}
        />

        {/* Client Endorsements & Feedback */}
        <Testimonials testimonials={testimonials} />

        {/* Direct Contact Channels (WhatsApp & Email Only) */}
        <Contact contact={settings.contact} settings={settings} />
      </main>

      {/* Footer */}
      <Footer
        settings={settings}
        onNavigate={handleNavigate}
        onOpenAdmin={() => {
          setIsAdminView(true);
          window.location.hash = 'admin';
        }}
      />

      {/* In-App Case Study Detail Modal (No External Redirects) */}
      <ProjectDetailModal
        project={selectedProject}
        allProjects={projects}
        settings={settings}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onNavigateToContact={() => {
          setSelectedProject(null);
          handleNavigate('contact');
        }}
      />
    </div>
  );
}
