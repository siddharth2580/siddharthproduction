import {Menu, Moon, Search, Sun, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {UI_COPY, UNIVERSE_IDENTITY} from '../data/universeData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

function MonogramCrest({compact = false}: {compact?: boolean}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center bg-[var(--brand-primary)] text-white transition-colors duration-300 group-hover:bg-[var(--brand-hover)] ${
        compact ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-9 w-9'
      }`}
      aria-hidden="true"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          stroke="#FFFFFF"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <path d="M12 2.5V21.5" stroke="#D2C295" strokeWidth="1" />
        <text
          x="6.4"
          y="15.3"
          fill="#FFFFFF"
          fontSize="8.8"
          fontFamily="Source Serif 4, Georgia, serif"
          fontWeight="700"
          textAnchor="middle"
        >
          S
        </text>
        <text
          x="17.6"
          y="15.3"
          fill="#FFFFFF"
          fontSize="8.8"
          fontFamily="Source Serif 4, Georgia, serif"
          fontWeight="700"
          textAnchor="middle"
        >
          P
        </text>
      </svg>
    </span>
  );
}

export function Navbar({
  isDark,
  onToggleTheme,
  onOpenSearch,
  mobileOpen,
  onMobileOpenChange,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const {lang, setLang, t} = useLanguage();

  const mainNavLinks = [
    {to: '/', label: t(UI_COPY.nav.home)},
    {to: '/projects', label: t(UI_COPY.nav.projects)},
    {to: '/education', label: t(UI_COPY.nav.education)},
    {to: '/moments', label: t(UI_COPY.nav.moments)},
    {to: '/about', label: t(UI_COPY.nav.about)},
  ];

  const utilityLinks = mainNavLinks.slice(1);

  useEffect(() => {
    onMobileOpenChange(false);
  }, [location.pathname, onMobileOpenChange]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onMobileOpenChange(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen, onMobileOpenChange]);

  return (
    <>
      <div className="sticky top-0 z-40 w-full max-w-full">
        {/* Tier 1: Desktop Utility Strip (lg: 1024px+) */}
        <div
          className="hidden h-11 text-[13px] text-white transition-colors duration-450 lg:block"
          style={{backgroundColor: 'var(--utility-bg)'}}
        >
          <div className="editorial-container flex h-full items-center justify-between gap-6">
            <p className="font-mono-editorial min-w-0 truncate text-[11px] leading-none tracking-[0.12em] text-white/92">
              {t(UNIVERSE_IDENTITY.coordinates)}
            </p>

            <div className="flex h-8 shrink-0 items-center gap-[18px]">
              <nav
                aria-label="Quick section links"
                className="flex h-8 items-center gap-[18px]"
              >
                {utilityLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="focus-editorial inline-flex h-8 items-center rounded-[6px] px-1 text-[13px] leading-none text-white/88 transition-colors hover:text-white whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex h-8 items-center gap-[10px]">
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="focus-editorial inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] px-2 text-[13px] leading-none text-white/92 transition-colors hover:bg-white/[0.08] hover:text-white whitespace-nowrap"
                  aria-label="Open Search Overlay"
                >
                  <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t(UI_COPY.nav.search)}</span>
                  <kbd className="font-mono-editorial ml-0.5 inline-flex items-center justify-center rounded-[6px] bg-white/[0.12] px-[6px] py-[2px] text-[11px] leading-none text-white/90">
                    ⌘K
                  </kbd>
                </button>

                {/* EN | HI Segmented Language Pill Toggle */}
                <div
                  role="group"
                  aria-label="Language selector"
                  className="inline-flex h-8 items-center rounded-full border border-white/20 bg-black/20 p-[2px]"
                >
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    aria-pressed={lang === 'en'}
                    className={`inline-flex h-full min-w-[34px] cursor-pointer items-center justify-center rounded-full px-2.5 font-mono-editorial text-[11px] leading-none font-semibold tracking-[0.06em] transition-colors whitespace-nowrap ${
                      lang === 'en'
                        ? 'bg-white text-[#2E2D29]'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('hi')}
                    aria-pressed={lang === 'hi'}
                    className={`inline-flex h-full min-w-[34px] cursor-pointer items-center justify-center rounded-full px-2.5 font-mono-editorial text-[11px] leading-none font-semibold tracking-[0.06em] transition-colors whitespace-nowrap ${
                      lang === 'hi'
                        ? 'bg-white text-[#2E2D29]'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    HI
                  </button>
                </div>

                {/* Light / Dark Theme Toggle */}
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="focus-editorial inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] px-2 text-[13px] leading-none text-white/92 transition-colors hover:bg-white/[0.08] hover:text-white whitespace-nowrap"
                  aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                  {isDark ? (
                    <>
                      <Sun className="h-3.5 w-3.5 shrink-0 text-[#D2C295]" aria-hidden="true" />
                      <span>{t(UI_COPY.nav.light)}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t(UI_COPY.nav.dark)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 2: Main Navigation Bar */}
        <header
          className={`border-b border-[var(--border-hairline)] backdrop-blur-[10px] transition-[background-color,box-shadow,border-color] duration-300 ${
            scrolled
              ? 'bg-[var(--bg-primary)]/94 shadow-[0_4px_20px_-6px_rgba(46,45,41,0.10)] dark:shadow-[0_6px_24px_-6px_rgba(0,0,0,0.45)]'
              : 'bg-[var(--bg-primary)]'
          }`}
        >
          <div className="editorial-container flex min-h-[68px] items-center justify-between gap-2.5 py-2 sm:gap-4 lg:h-16 lg:min-h-[64px] lg:py-0">
            {/* Left: SP Architectural Monogram Crest + Brand Title */}
            <NavLink
              to="/"
              end
              className="focus-editorial group flex min-h-[44px] min-w-0 shrink items-center gap-2.5 sm:gap-3.5"
              aria-label="Siddharth Production Home"
            >
              <MonogramCrest compact />

              {/* Compact 2-line architectural wordmark on very narrow phones (<420px), single-line above */}
              <span className="font-serif-editorial flex flex-col leading-[1.12] font-bold tracking-[0.05em] text-[var(--text-primary)] min-[420px]:hidden">
                <span className="text-[11px]">SIDDHARTH</span>
                <span className="text-[11px] text-[var(--brand-primary)]">PRODUCTION</span>
              </span>
              <span className="font-serif-editorial hidden text-[15px] font-bold tracking-[0.04em] text-[var(--text-primary)] whitespace-nowrap min-[420px]:inline sm:text-lg">
                {UNIVERSE_IDENTITY.brandName}
              </span>
            </NavLink>

            {/* Right: Desktop Page Links + Mobile/Tablet Single-Row Controls */}
            <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <nav aria-label="Main Navigation" className="hidden items-center gap-[28px] lg:flex">
                {mainNavLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className="focus-editorial inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap"
                  >
                    {({isActive}) => (
                      <span
                        data-active={isActive}
                        className={`nav-underline-link text-[15px] leading-none font-semibold ${
                          isActive
                            ? 'text-[var(--brand-primary)]'
                            : 'text-[var(--text-primary)] hover:text-[var(--brand-primary)]'
                        }`}
                      >
                        {link.label}
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>

              {/* Mobile & Tablet Single-Row Action Controls (< 1024px) */}
              <div className="flex shrink-0 items-center gap-2.5 lg:hidden">
                {/* EN | HI Segmented Pill (44px touch height) */}
                <div
                  role="group"
                  aria-label="Language selector"
                  className="inline-flex h-11 items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    aria-pressed={lang === 'en'}
                    className={`flex h-full min-w-[34px] cursor-pointer items-center justify-center rounded-full px-2 font-mono-editorial text-[11px] font-semibold transition-colors whitespace-nowrap sm:min-w-[40px] ${
                      lang === 'en'
                        ? 'bg-[var(--brand-primary)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('hi')}
                    aria-pressed={lang === 'hi'}
                    className={`flex h-full min-w-[34px] cursor-pointer items-center justify-center rounded-full px-2 font-mono-editorial text-[11px] font-semibold transition-colors whitespace-nowrap sm:min-w-[40px] ${
                      lang === 'hi'
                        ? 'bg-[var(--brand-primary)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    HI
                  </button>
                </div>

                {/* Tablet Search Button (44x44) — on <640px Search lives prominently inside the drawer */}
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="focus-editorial hidden h-11 w-11 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] sm:flex"
                  aria-label="Open Search"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </button>

                {/* Light / Dark Toggle (44x44) */}
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="focus-editorial flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
                  aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                  {isDark ? (
                    <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
                  ) : (
                    <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
                  )}
                </button>

                {/* Hamburger Menu Button (44x44) */}
                <button
                  type="button"
                  onClick={() => onMobileOpenChange(!mobileOpen)}
                  className="focus-editorial flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
                  aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-nav-drawer"
                >
                  {mobileOpen ? (
                    <X className="h-[18px] w-[18px]" aria-hidden="true" />
                  ) : (
                    <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Accessible Mobile & Tablet Navigation Drawer (< 1024px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer-backdrop"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
            className="fixed inset-0 z-50 flex justify-end bg-[#121214]/60 backdrop-blur-xs lg:hidden"
            onClick={() => onMobileOpenChange(false)}
          >
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Drawer"
              initial={{x: '100%'}}
              animate={{x: 0}}
              exit={{x: '100%'}}
              transition={{duration: 0.32, ease: [0.22, 1, 0.36, 1]}}
              className="drawer-viewport flex w-full max-w-[360px] flex-col justify-between overflow-y-auto overscroll-contain border-l border-[var(--border-hairline)] bg-[var(--bg-primary)] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-5 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <MonogramCrest />
                    <span className="font-serif-editorial truncate text-base font-bold tracking-[0.04em] text-[var(--text-primary)]">
                      {UNIVERSE_IDENTITY.brandName}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onMobileOpenChange(false)}
                    className="focus-editorial flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-[18px] w-[18px]" aria-hidden="true" />
                  </button>
                </div>

                {/* Quick Search Trigger */}
                <div className="border-b border-[var(--border-hairline)] px-5 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      onMobileOpenChange(false);
                      onOpenSearch();
                    }}
                    className="focus-editorial flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 text-left text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--text-primary)]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Search className="h-4 w-4 text-[var(--brand-primary)]" aria-hidden="true" />
                      <span>{t(UI_COPY.nav.search)}</span>
                    </span>
                    <kbd className="font-mono-editorial inline-flex items-center justify-center rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-[6px] py-[2px] text-[11px] leading-none text-[var(--text-secondary)]">
                      ⌘K
                    </kbd>
                  </button>
                </div>

                {/* Navigation Links */}
                <nav
                  aria-label="Mobile Navigation"
                  className="flex flex-col divide-y divide-[var(--border-hairline)] px-5 py-2"
                >
                  {mainNavLinks.map((link, idx) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => onMobileOpenChange(false)}
                      className={({isActive}) =>
                        `focus-editorial flex min-h-[54px] items-center justify-between gap-4 py-3 text-[17px] font-semibold transition-colors ${
                          isActive
                            ? 'text-[var(--brand-primary)]'
                            : 'text-[var(--text-primary)] hover:text-[var(--brand-primary)]'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <span className="font-mono-editorial text-xs text-[var(--text-secondary)] tabular-nums">
                        0{idx + 1}
                      </span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer Metadata & Controls */}
              <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-5 py-5">
                <div className="flex items-center justify-between gap-3">
                  <div
                    role="group"
                    aria-label="Language selector"
                    className="inline-flex h-11 items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      aria-pressed={lang === 'en'}
                      className={`flex h-full min-w-[44px] cursor-pointer items-center justify-center rounded-full px-3 font-mono-editorial text-[11px] font-semibold transition-colors ${
                        lang === 'en'
                          ? 'bg-[var(--brand-primary)] text-white'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('hi')}
                      aria-pressed={lang === 'hi'}
                      className={`flex h-full min-w-[44px] cursor-pointer items-center justify-center rounded-full px-3 font-mono-editorial text-[11px] font-semibold transition-colors ${
                        lang === 'hi'
                          ? 'bg-[var(--brand-primary)] text-white'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      HI
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="focus-editorial inline-flex h-11 cursor-pointer items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
                    aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  >
                    {isDark ? (
                      <>
                        <Sun className="h-4 w-4 text-[var(--brand-primary)]" aria-hidden="true" />
                        <span>{t(UI_COPY.nav.light)}</span>
                      </>
                    ) : (
                      <>
                        <Moon className="h-4 w-4" aria-hidden="true" />
                        <span>{t(UI_COPY.nav.dark)}</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="font-mono-editorial mt-4 text-[11px] tracking-[0.1em] text-[var(--text-secondary)]">
                  {t(UNIVERSE_IDENTITY.coordinates)}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
