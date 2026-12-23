import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';
import { PORTFOLIO_DATA, type ProjectItem } from './data/portfolio';

const THEME_STORAGE_KEY = 'ashwin-portfolio-theme';

function getInitialTheme(): boolean {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) !== 'light';
  } catch {
    return true;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Sync theme with <html> class, localStorage, and theme-color meta tag
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#070707' : '#FFFFFF');
    }
  }, [isDark]);

  // Track active navigation section via IntersectionObserver
  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0A0A0A] dark:bg-[#070707] dark:text-white transition-colors duration-300">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[#22C55E] focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:text-[#050505]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <main id="main-content">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <About />
          <Skills />
          <Experience />
          <Projects
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <Education />
          <Contact />
        </main>

        <Footer onOpenResume={() => setIsResumeOpen(true)} />
        <BackToTop />
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
