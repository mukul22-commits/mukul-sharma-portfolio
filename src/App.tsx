import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ArchitectureLab } from './components/ArchitectureLab';
import { CareerRoadmap } from './components/CareerRoadmap';
import { ContactSection } from './components/ContactSection';
import { CybersecurityExplorer } from './components/CybersecurityExplorer';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GitHubSection } from './components/GitHubSection';
import { HeroSection } from './components/HeroSection';
import { InterestExplorer } from './components/InterestExplorer';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollReveal } from './components/ScrollReveal';
import { SkillExplorer } from './components/SkillExplorer';
import { ARCHITECTURE_PIPELINES, CAREER_MODES, PROJECTS } from './data/portfolio';
import { CareerModeId, ProjectCategory, ProjectItem } from './types/portfolio';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal })),
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal })),
);
const GlobalCommandPalette = lazy(() =>
  import('./components/GlobalCommandPalette').then((m) => ({
    default: m.GlobalCommandPalette,
  })),
);

export default function App() {
  const [activeModeId, setActiveModeId] = useState<CareerModeId>('engineer');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [projectCategory, setProjectCategory] =
    useState<ProjectCategory>('All Projects');
  const [projectSearchQuery, setProjectSearchQuery] = useState<string>('');
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArchitectureId, setSelectedArchitectureId] = useState<string>(
    ARCHITECTURE_PIPELINES[0].id,
  );
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [highContrastGrid, setHighContrastGrid] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const activeMode = useMemo(
    () => CAREER_MODES.find((m) => m.id === activeModeId) ?? CAREER_MODES[2],
    [activeModeId],
  );

  // Listen to OS prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Global Ctrl+K / Cmd+K Command Palette shortcut
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Scroll spy for active section indicator
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      setActiveSection(sectionId);
    },
    [reducedMotion],
  );

  const handleOpenProjectById = useCallback((projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  }, []);

  const handleInspectArchitecture = useCallback(
    (architectureId: string) => {
      setSelectedArchitectureId(architectureId);
      scrollToSection('architecture-lab');
    },
    [scrollToSection],
  );

  const handleSelectSkillForProjects = useCallback(
    (skillName: string) => {
      setProjectCategory('All Projects');
      setProjectSearchQuery('');
      setHighlightedSkill(skillName);
      scrollToSection('projects');
    },
    [scrollToSection],
  );

  return (
    <div
      className={`min-h-screen bg-[#060911] text-slate-100 ${
        highContrastGrid ? 'high-contrast-grid' : ''
      } ${reducedMotion ? 'reduced-motion' : ''}`}
    >
      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        activeMode={activeMode}
        onNavigate={scrollToSection}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <main id="main-content" className="tech-grid-bg">
        <HeroSection
          activeMode={activeMode}
          onSelectMode={setActiveModeId}
          onExploreDomain={scrollToSection}
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onSelectProject={handleOpenProjectById}
          reducedMotion={reducedMotion}
        />

        <ScrollReveal reducedMotion={reducedMotion}>
          <AboutSection
            activeMode={activeMode}
            onSelectProject={handleOpenProjectById}
          />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <CybersecurityExplorer
            activeModeId={activeModeId}
            onSelectMode={setActiveModeId}
            onSelectProject={handleOpenProjectById}
          />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <ProjectsSection
            activeCategory={projectCategory}
            onSelectCategory={setProjectCategory}
            searchQuery={projectSearchQuery}
            onSearchChange={setProjectSearchQuery}
            activeMode={activeMode}
            highlightedSkill={highlightedSkill}
            onClearSkillHighlight={() => setHighlightedSkill(null)}
            onOpenProject={setSelectedProject}
            onInspectArchitecture={handleInspectArchitecture}
          />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <ArchitectureLab
            activeMode={activeMode}
            selectedArchitectureId={selectedArchitectureId}
            onSelectArchitectureId={setSelectedArchitectureId}
          />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <SkillExplorer
            activeMode={activeMode}
            onSelectSkillForProjects={handleSelectSkillForProjects}
            onOpenProjectById={handleOpenProjectById}
          />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <InterestExplorer activeMode={activeMode} />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <ExperienceSection
            activeMode={activeMode}
            onOpenProjectById={handleOpenProjectById}
          />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <AchievementsSection activeMode={activeMode} />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <CareerRoadmap
            activeMode={activeMode}
            onSelectMode={setActiveModeId}
          />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <GitHubSection activeMode={activeMode} />
        </ScrollReveal>

        <ScrollReveal reducedMotion={reducedMotion}>
          <ContactSection activeMode={activeMode} />
        </ScrollReveal>
      </main>

      <Footer
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        highContrastGrid={highContrastGrid}
        onToggleHighContrastGrid={() => setHighContrastGrid((prev) => !prev)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            activeMode={activeMode}
            onClose={() => setSelectedProject(null)}
            onInspectArchitecture={handleInspectArchitecture}
          />
        )}

        {resumeModalOpen && (
          <ResumeModal
            isOpen={resumeModalOpen}
            initialTrackId={activeModeId}
            activeMode={activeMode}
            onClose={() => setResumeModalOpen(false)}
          />
        )}

        {commandPaletteOpen && (
          <GlobalCommandPalette
            isOpen={commandPaletteOpen}
            onClose={() => setCommandPaletteOpen(false)}
            onNavigate={scrollToSection}
            onSelectMode={setActiveModeId}
            onOpenProject={setSelectedProject}
            onOpenResume={() => setResumeModalOpen(true)}
            reducedMotion={reducedMotion}
            onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
          />
        )}
      </Suspense>
    </div>
  );
}
