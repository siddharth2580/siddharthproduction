/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AnimatePresence, motion} from 'motion/react';
import {useCallback, useEffect, useState} from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import {Footer} from './components/Footer';
import {MediaLightbox} from './components/MediaLightbox';
import {Navbar} from './components/Navbar';
import {ProjectModal} from './components/ProjectModal';
import {SearchOverlay} from './components/SearchOverlay';
import {LanguageProvider, useLanguage} from './context/LanguageContext';
import {UI_COPY, type MediaAsset, type ProjectItem} from './data/universeData';
import {AboutPage} from './pages/AboutPage';
import {EducationPage} from './pages/EducationPage';
import {HomePage} from './pages/HomePage';
import {MomentsPage} from './pages/MomentsPage';
import {ProjectsPage} from './pages/ProjectsPage';

function ScrollToTop() {
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [pathname]);
  return null;
}

function UniverseShell() {
  const location = useLocation();
  const {t} = useLanguage();

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('su_theme') === 'dark';
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaAsset | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    window.localStorage.setItem('su_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSelectedProject(null);
        setSelectedMedia(null);
        setMobileMenuOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const hasOverlay =
      searchOpen ||
      mobileMenuOpen ||
      selectedProject !== null ||
      selectedMedia !== null;
    document.body.style.overflow = hasOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, searchOpen, selectedMedia, selectedProject]);

  return (
    <div className="shell-viewport flex max-w-full flex-col overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-450">
      <a href="#main-content" className="skip-to-content">
        {t(UI_COPY.nav.skipToContent)}
      </a>

      <ScrollToTop />

      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenSearch={() => {
          setMobileMenuOpen(false);
          setSearchOpen(true);
        }}
        mobileOpen={mobileMenuOpen}
        onMobileOpenChange={setMobileMenuOpen}
      />

      <main id="main-content" className="w-full max-w-full flex-1 overflow-x-clip">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -4}}
            transition={{duration: 0.38, ease: [0.22, 1, 0.36, 1]}}
            className="w-full max-w-full overflow-x-clip"
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <HomePage
                    onSelectProject={setSelectedProject}
                    onInspectMedia={setSelectedMedia}
                  />
                }
              />
              <Route
                path="/projects"
                element={
                  <ProjectsPage
                    onSelectProject={setSelectedProject}
                    onInspectMedia={setSelectedMedia}
                  />
                }
              />
              <Route path="/education" element={<EducationPage />} />
              <Route
                path="/moments"
                element={<MomentsPage onInspectMedia={setSelectedMedia} />}
              />
              <Route path="/travel" element={<Navigate to="/moments" replace />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <SearchOverlay
        isOpen={searchOpen}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onClose={() => setSearchOpen(false)}
        onSelectProject={setSelectedProject}
        onInspectMedia={setSelectedMedia}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <MediaLightbox
        media={selectedMedia}
        onClose={() => setSelectedMedia(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <UniverseShell />
      </BrowserRouter>
    </LanguageProvider>
  );
}
