import {ArrowUpRight, CornerDownLeft, Search, SearchX, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {
  CERTIFICATIONS,
  EDUCATION_MILESTONES,
  MOMENTS_GALLERY,
  PROJECTS,
  SOCIAL_LINKS,
  SPECIALIZED_TRAINING,
  UI_COPY,
  type MediaAsset,
  type ProjectItem,
} from '../data/universeData';

interface SearchResult {
  id: string;
  group: string;
  label: string;
  detail: string;
  keywords: string;
  action: () => void;
  href?: string;
  external?: boolean;
}

interface SearchOverlayProps {
  isOpen: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onInspectMedia: (media: MediaAsset) => void;
}

export function SearchOverlay({
  isOpen,
  isDark,
  onToggleTheme,
  onClose,
  onSelectProject,
  onInspectMedia,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();
  const {toggleLang, t} = useLanguage();

  const items: SearchResult[] = useMemo(() => {
    const pages: SearchResult[] = [
      {
        id: 'page-home',
        group: 'Pages',
        label: `${t(UI_COPY.nav.home)} — ${t(UI_COPY.home.overviewKicker)}`,
        detail: 'Route: /',
        keywords: 'home landing overview siddharth production sp hinglishtube',
        action: () => {
          navigate('/');
          onClose();
        },
      },
      {
        id: 'page-projects',
        group: 'Pages',
        label: `${t(UI_COPY.nav.projects)} — ${t(UI_COPY.projectsPage.title)}`,
        detail: 'Route: /projects',
        keywords: 'projects builds smriti verity hinglishtube startup landing page windows desktop assistant compiler llvm vty pytest python',
        action: () => {
          navigate('/projects');
          onClose();
        },
      },
      {
        id: 'page-education',
        group: 'Pages',
        label: `${t(UI_COPY.nav.education)} — ${t(UI_COPY.educationPage.title)}`,
        detail: 'Route: /education',
        keywords: 'education mca bca chandigarh university vaish college outskill udemy certificates',
        action: () => {
          navigate('/education');
          onClose();
        },
      },
      {
        id: 'page-moments',
        group: 'Pages',
        label: `${t(UI_COPY.nav.moments)} — ${t(UI_COPY.momentsPage.title)}`,
        detail: 'Route: /moments',
        keywords: 'moments travel switzerland japan iceland italy norway new zealand photos videos gallery',
        action: () => {
          navigate('/moments');
          onClose();
        },
      },
      {
        id: 'page-about',
        group: 'Pages',
        label: `${t(UI_COPY.nav.about)} — ${t(UI_COPY.aboutPage.title)}`,
        detail: 'Route: /about',
        keywords: 'about overview tools technologies siddharth production sp',
        action: () => {
          navigate('/about');
          onClose();
        },
      },
    ];

    const projectItems: SearchResult[] = PROJECTS.map((prj) => ({
      id: `prj-${prj.id}`,
      group: 'Projects',
      label: `${prj.id} — ${prj.title}`,
      detail: `${t(prj.category)} · ${prj.stack.join(' · ')}`,
      keywords: `${prj.id} ${prj.title} ${prj.tagline?.en ?? ''} ${prj.category.en} ${prj.description.en} ${prj.description.hi} ${prj.stack.join(' ')} ${prj.status.en}`,
      action: () => {
        onSelectProject(prj);
        onClose();
      },
    }));

    const eduItems: SearchResult[] = EDUCATION_MILESTONES.map((edu) => ({
      id: `edu-${edu.id}`,
      group: 'Education',
      label: t(edu.degreeOrProgram),
      detail: `${edu.period} · ${edu.institution}`,
      keywords: `${edu.id} ${edu.degreeOrProgram.en} ${edu.institution} ${edu.score || ''}`,
      action: () => {
        navigate('/education');
        onClose();
      },
    }));

    const trainingItems: SearchResult[] = SPECIALIZED_TRAINING.map((course) => ({
      id: `trn-${course.id}`,
      group: 'Training',
      label: `${course.platform} — ${t(course.program)}`,
      detail: `${t(course.status)} · ${course.tracks.map((tr) => t(tr.title)).join(' · ')}`,
      keywords: `${course.id} ${course.platform} ${course.program.en} mern genai mongodb postman mcp rag javascript react node express`,
      action: () => {
        navigate('/education');
        onClose();
      },
    }));

    const certItems: SearchResult[] = CERTIFICATIONS.map((cert) => ({
      id: `cert-${cert.id}`,
      group: 'Certificates',
      label: t(cert.title),
      detail: `${cert.issuer} · ${t(cert.details)}`,
      keywords: `${cert.id} ${cert.title.en} ${cert.issuer} ${cert.credentialId || ''} certificate`,
      external: true,
      href: cert.credentialUrl,
      action: () => {
        onClose();
      },
    }));

    const mediaItems: SearchResult[] = MOMENTS_GALLERY.map((m) => ({
      id: `med-${m.id}`,
      group: 'Moments',
      label: t(m.title),
      detail: `${m.country} · ${m.location}`,
      keywords: `${m.id} ${m.title.en} ${m.title.hi} ${m.country} ${m.category} ${m.location} ${m.type}`,
      action: () => {
        onInspectMedia(m);
        onClose();
      },
    }));

    const langItem: SearchResult = {
      id: 'toggle-lang',
      group: 'Language',
      label: t(UI_COPY.search.switchLangLabel),
      detail: t(UI_COPY.search.switchLangDetail),
      keywords: 'language english hinglish hi en translate bhasha',
      action: () => {
        toggleLang();
        onClose();
      },
    };

    const themeItem: SearchResult = {
      id: 'toggle-theme',
      group: 'Appearance',
      label: isDark ? t(UI_COPY.search.switchLight) : t(UI_COPY.search.switchDark),
      detail: t(UI_COPY.search.toggleThemeDetail),
      keywords: 'theme light dark mode toggle',
      action: () => {
        onToggleTheme();
        onClose();
      },
    };

    const socialItems: SearchResult[] = SOCIAL_LINKS.map((social) => ({
      id: `social-${social.id}`,
      group: 'Connect',
      label: `${social.label} · ${social.handle}`,
      detail: social.href.replace(/^https?:\/\//, ''),
      keywords: `social connect ${social.label} ${social.handle} ${social.id}`,
      external: true,
      href: social.href,
      action: () => {
        onClose();
      },
    }));

    return [
      ...pages,
      ...projectItems,
      ...eduItems,
      ...trainingItems,
      ...certItems,
      ...mediaItems,
      langItem,
      themeItem,
      ...socialItems,
    ];
  }, [
    isDark,
    navigate,
    onClose,
    onInspectMedia,
    onSelectProject,
    onToggleTheme,
    t,
    toggleLang,
  ]);

  useEffect(() => {
    if (!query.trim()) {
      setDebouncedQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 160);
    return () => window.clearTimeout(timer);
  }, [query]);

  const filteredItems = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [items, debouncedQuery]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setDebouncedQuery('');
      setSelectedIndex(0);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [debouncedQuery]);

  const handleClearQuery = () => {
    setQuery('');
    setDebouncedQuery('');
    setSelectedIndex(0);
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0,
        );
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : 0,
        );
        return;
      }
      if (event.key === 'Enter' && filteredItems[selectedIndex]) {
        const chosen = filteredItems[selectedIndex];
        if (!chosen.href) {
          event.preventDefault();
          chosen.action();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filteredItems, isOpen, onClose, selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22}}
          className="fixed inset-0 z-50 flex flex-col bg-[#121214]/88 p-4 pt-[6dvh] backdrop-blur-md sm:pt-[10dvh]"
          role="dialog"
          aria-modal="true"
          aria-label="Search Overlay"
          onClick={onClose}
        >
          <motion.div
            key="search-panel"
            initial={{opacity: 0, y: -10, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: -8, scale: 0.98}}
            transition={{duration: 0.3, ease: [0.22, 1, 0.36, 1]}}
            className="modal-viewport-panel mx-auto flex w-full max-w-3xl flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-primary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3 sm:px-5 sm:py-4">
              <Search className="h-5 w-5 shrink-0 text-[var(--brand-primary)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(UI_COPY.search.placeholder)}
                className="min-h-[44px] w-full min-w-0 bg-transparent text-base text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none"
                aria-label="Search Siddharth Production"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearQuery}
                  className="focus-editorial inline-flex min-h-[36px] shrink-0 cursor-pointer items-center px-2.5 font-mono-editorial text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)]"
                  aria-label={t(UI_COPY.search.clearSearch)}
                >
                  {t(UI_COPY.search.clearSearch)}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="focus-editorial flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
                aria-label="Close Search Overlay"
              >
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain divide-y divide-[var(--border-hairline)]">
              {filteredItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                  <div className="flex h-12 w-12 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--brand-primary)]">
                    <SearchX className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-serif-editorial mt-4 text-xl font-semibold text-[var(--text-primary)]">
                    {t(UI_COPY.search.empty)} &ldquo;{debouncedQuery.trim()}&rdquo;
                  </p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t(UI_COPY.search.emptyBody)}
                  </p>
                  <button
                    type="button"
                    onClick={handleClearQuery}
                    className="focus-editorial mt-6 inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                  >
                    {t(UI_COPY.search.clearSearch)}
                  </button>
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const selected = idx === selectedIndex;
                  const rowClasses = `flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors sm:px-5 ${
                    selected ? 'bg-[var(--bg-secondary)]' : 'bg-[var(--bg-primary)]'
                  }`;
                  const rowInner = (
                    <>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-editorial shrink-0 text-[11px] text-[var(--brand-primary)]">
                            {item.group}
                          </span>
                          <span className="truncate text-sm font-semibold text-[var(--text-primary)]">
                            {item.label}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                      <div className="shrink-0 text-[var(--text-secondary)]">
                        {item.external ? (
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </div>
                    </>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={item.action}
                        className={rowClasses}
                      >
                        {rowInner}
                      </a>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                      className={rowClasses}
                    >
                      {rowInner}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 py-2.5 font-mono-editorial text-[11px] text-[var(--text-secondary)] sm:px-5">
              <span>{t(UI_COPY.search.navHint)}</span>
              <span>{t(UI_COPY.search.escHint)}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
