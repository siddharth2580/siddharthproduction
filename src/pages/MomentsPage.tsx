import {ArrowLeft, Images} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {MediaFrame} from '../components/MediaFrame';
import {Reveal} from '../components/Reveal';
import {useLanguage} from '../context/LanguageContext';
import {
  GALLERY_CATEGORIES,
  MOMENTS_GALLERY,
  UI_COPY,
  type MediaAsset,
} from '../data/universeData';

interface MomentsPageProps {
  onInspectMedia: (media: MediaAsset) => void;
}

export function MomentsPage({onInspectMedia}: MomentsPageProps) {
  const {t} = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredMoments = useMemo(() => {
    if (selectedCategory === 'All') return MOMENTS_GALLERY;
    if (selectedCategory === 'Videos') {
      return MOMENTS_GALLERY.filter((item) => item.type === 'video');
    }
    return MOMENTS_GALLERY.filter(
      (item) => item.country === selectedCategory || item.category === selectedCategory,
    );
  }, [selectedCategory]);

  return (
    <div className="editorial-container py-12 sm:py-16 lg:py-24">
      {/* Breadcrumb & Header */}
      <div className="border-b border-[var(--border-hairline)] pb-8 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="font-mono-editorial flex items-center gap-2 text-xs text-[var(--text-secondary)]"
          >
            <Link
              to="/"
              className="focus-editorial inline-flex min-h-[44px] items-center hover:text-[var(--brand-primary)]"
            >
              {t(UI_COPY.nav.home)}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--brand-primary)]">{t(UI_COPY.nav.moments)}</span>
          </nav>

          <Link
            to="/"
            className="focus-editorial inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_COPY.nav.backToHome)}</span>
          </Link>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-6 sm:mt-7">
          <div>
            <h1 className="font-serif-editorial type-display font-bold text-[var(--text-primary)]">
              {t(UI_COPY.momentsPage.title)}
            </h1>
            <p className="type-body mt-4 max-w-2xl text-[var(--text-secondary)]">
              {t(UI_COPY.momentsPage.subtitle)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter moments by country or video"
            className="flex w-full max-w-full flex-wrap items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-1.5 sm:w-fit"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`focus-editorial inline-flex min-h-[44px] shrink-0 cursor-pointer items-center px-3.5 text-xs font-semibold transition-colors whitespace-nowrap sm:px-4 ${
                    active
                      ? 'bg-[var(--brand-primary)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Gallery Grid: 1-col Mobile -> 2-col Tablet -> 3-col Desktop */}
      <AnimatePresence mode="wait">
        {filteredMoments.length === 0 ? (
          <motion.div
            key="moments-empty"
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -4}}
            transition={{duration: 0.22, ease: [0.22, 1, 0.36, 1]}}
            className="editorial-card mt-10 flex flex-col items-center justify-center p-10 text-center sm:mt-12 sm:p-14"
          >
            <div className="flex h-12 w-12 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--brand-primary)]">
              <Images className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-serif-editorial mt-4 text-2xl font-bold text-[var(--text-primary)]">
              {t(UI_COPY.momentsPage.emptyTitle)}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {t(UI_COPY.momentsPage.emptyBody)}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="focus-editorial mt-6 inline-flex min-h-[44px] cursor-pointer items-center bg-[var(--brand-primary)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)]"
            >
              {t(UI_COPY.momentsPage.resetFilter)}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={selectedCategory}
            initial={{opacity: 0, y: 6}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0}}
            transition={{duration: 0.22, ease: [0.22, 1, 0.36, 1]}}
            className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]"
          >
            {filteredMoments.map((item, idx) => (
              <Reveal key={item.id} delayMs={Math.min(idx * 55, 280)}>
                <MediaFrame
                  media={item}
                  onInspect={onInspectMedia}
                  aspectClass="aspect-[4/3]"
                  className="h-full"
                  lazy={idx > 2}
                />
              </Reveal>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
