import {ArrowDown, ArrowRight, ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {AnimatedCounter} from '../components/AnimatedCounter';
import {BrowserMockupFrame} from '../components/BrowserMockupFrame';
import {MediaFrame} from '../components/MediaFrame';
import {Reveal} from '../components/Reveal';
import {SmritiMockupFrame} from '../components/SmritiMockupFrame';
import {useLanguage} from '../context/LanguageContext';
import {
  EDITORIAL_HIGHLIGHTS,
  HERO_FEATURED_MEDIA,
  IMPACT_COUNTERS,
  PROJECTS,
  SPLIT_SPOTLIGHTS,
  UI_COPY,
  UNIVERSE_IDENTITY,
  type MediaAsset,
  type ProjectItem,
} from '../data/universeData';

interface HomePageProps {
  onSelectProject: (project: ProjectItem) => void;
  onInspectMedia: (media: MediaAsset) => void;
}

export function HomePage({onSelectProject, onInspectMedia}: HomePageProps) {
  const {t} = useLanguage();
  const flagshipProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const secondaryProjects = PROJECTS.filter((p) => p.id !== flagshipProject?.id);

  const handleScrollToIntro = () => {
    const el = document.getElementById('universe-intro');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="w-full max-w-full overflow-x-clip">
      {/* 01 / Full-Bleed Hero Banner (100dvh-safe viewport height) */}
      <section
        aria-labelledby="home-hero-title"
        className="hero-viewport relative flex items-end overflow-hidden bg-[#121214]"
      >
        {HERO_FEATURED_MEDIA.type === 'video' && HERO_FEATURED_MEDIA.src ? (
          <video
            src={HERO_FEATURED_MEDIA.src}
            poster={HERO_FEATURED_MEDIA.poster || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <img
            src={HERO_FEATURED_MEDIA.src}
            alt={t(HERO_FEATURED_MEDIA.title)}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(18,18,20,0.84) 0%, rgba(18,18,20,0.44) 48%, rgba(18,18,20,0.16) 100%)',
          }}
        />

        <div className="editorial-container relative z-10 pt-20 pb-12 sm:pt-24 sm:pb-16 md:pb-24">
          <p className="font-mono-editorial text-xs tracking-[0.16em] text-[#D2C295] uppercase">
            {t(UNIVERSE_IDENTITY.heroKicker)}
          </p>

          <h1
            id="home-hero-title"
            className="font-serif-editorial type-display mt-3.5 max-w-4xl font-bold text-white"
          >
            {UNIVERSE_IDENTITY.heroHeadline}
          </h1>

          <p className="type-body mt-4 max-w-2xl text-white/90 sm:mt-5">
            {t(UNIVERSE_IDENTITY.heroSubtitle)}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
            <button
              type="button"
              onClick={handleScrollToIntro}
              className="focus-editorial editorial-transition inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 bg-[var(--brand-primary)] px-6 text-sm font-semibold text-white hover:bg-[var(--brand-hover)] whitespace-nowrap sm:px-7"
            >
              <span>{t(UI_COPY.home.exploreUniverse)}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onInspectMedia(HERO_FEATURED_MEDIA)}
              className="focus-editorial editorial-transition inline-flex min-h-[48px] cursor-pointer items-center gap-2 border border-white/35 bg-black/25 px-5 text-sm font-semibold text-white backdrop-blur-xs hover:border-white hover:bg-black/40 whitespace-nowrap sm:px-6"
            >
              <span>{t(UI_COPY.home.viewPhoto)}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 02 / Intro Statement Block */}
      <section
        id="universe-intro"
        aria-labelledby="intro-heading"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]"
      >
        <div className="editorial-container max-w-[820px] py-16 text-center sm:py-20 lg:py-24">
          <Reveal>
            <p className="font-mono-editorial text-xs tracking-[0.16em] text-[var(--brand-primary)] uppercase">
              {t(UI_COPY.home.overviewKicker)}
            </p>
            <h2
              id="intro-heading"
              className="font-serif-editorial mt-4 text-[clamp(1.35rem,2.6vw,1.75rem)] leading-[1.48] font-normal text-[var(--text-primary)] [text-wrap:balance] sm:mt-5"
            >
              {t(UNIVERSE_IDENTITY.missionStatement)}
            </h2>
            <div className="mt-7 sm:mt-8">
              <Link
                to="/about"
                className="focus-editorial group inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[var(--brand-primary)] px-1 text-base font-semibold text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-hover)]"
              >
                <span>{t(UI_COPY.home.aboutCta)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03 / Editorial Grid: Flagship Build (HinglishTube) & Highlights */}
      <section
        aria-labelledby="editorial-grid-heading"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)]"
      >
        <div className="editorial-container py-14 sm:py-20 lg:py-24">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
              <div>
                <p className="font-mono-editorial text-xs tracking-[0.16em] text-[var(--brand-primary)] uppercase">
                  {t(UI_COPY.home.highlightsKicker)}
                </p>
                <h2
                  id="editorial-grid-heading"
                  className="font-serif-editorial type-section mt-2 font-bold text-[var(--text-primary)]"
                >
                  {t(UI_COPY.home.highlightsTitle)}
                </h2>
              </div>
              <Link
                to="/projects"
                className="focus-editorial group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-link)] hover:underline"
              >
                <span>{t(UI_COPY.home.allProjectsLink)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          {/* Row 1 — Full-Width Featured Spotlight (Smriti / PRJ-03) */}
          {flagshipProject && (
            <Reveal delayMs={60}>
              <article className="editorial-card editorial-card-interactive group overflow-hidden border-t-2 border-t-[var(--brand-primary)]">
                <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                  {/* 7 Cols — Sleek Preview Frame */}
                  <div
                    className={`flex min-w-0 items-center border-b border-[var(--border-hairline)] p-4 sm:p-6 lg:col-span-7 lg:self-stretch lg:border-b-0 lg:p-7 ${
                      flagshipProject.smritiDossier
                        ? 'bg-[#121215]'
                        : 'bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <div className="w-full">
                      {flagshipProject.smritiDossier ? (
                        <SmritiMockupFrame
                          screenshotSrc={flagshipProject.screenshotSrc || flagshipProject.media.src}
                          addressLabel={
                            flagshipProject.displayDomain || 'github.com/siddharth2580/smriti'
                          }
                          repoUrl={flagshipProject.githubUrl}
                          alt={flagshipProject.title}
                          badgeText={t(flagshipProject.media.badge)}
                          aspectClass="aspect-[16/10]"
                          lazy
                          onClick={() => onSelectProject(flagshipProject)}
                        />
                      ) : (
                        <BrowserMockupFrame
                          screenshotSrc={flagshipProject.screenshotSrc || flagshipProject.media.src}
                          addressLabel={flagshipProject.displayDomain || 'hinglishtube.vercel.app'}
                          liveUrl={flagshipProject.liveUrl}
                          alt={flagshipProject.title}
                          badgeText={t(flagshipProject.media.badge)}
                          aspectClass="aspect-[16/10]"
                          lazy
                          onClick={() => onSelectProject(flagshipProject)}
                        />
                      )}
                    </div>
                  </div>

                  {/* 5 Cols — Details & Actions */}
                  <div className="min-w-0 p-5 sm:p-7 lg:col-span-5 lg:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-mono-editorial font-medium text-[var(--brand-primary)] tabular-nums">
                        {flagshipProject.id} · {t(flagshipProject.category)}
                      </span>
                      <span className="font-mono-editorial tabular-nums">
                        {t(flagshipProject.status)} · {flagshipProject.year}
                      </span>
                    </div>

                    <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(flagshipProject)}
                        className="focus-editorial cursor-pointer text-left"
                      >
                        <span className="headline-underline">{flagshipProject.title}</span>
                      </button>
                    </h3>

                    {flagshipProject.tagline && (
                      <p className="font-serif-editorial mt-1 text-sm italic text-[var(--brand-primary)]">
                        {t(flagshipProject.tagline)}
                      </p>
                    )}

                    <p className="type-body mt-3 text-[var(--text-secondary)]">
                      {t(flagshipProject.description)}
                    </p>

                    {(flagshipProject.smritiDossier || flagshipProject.dossier) && (
                      <p className="mt-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {t(UI_COPY.home.capabilitiesLabel)}
                        </span>{' '}
                        {flagshipProject.smritiDossier
                          ? t(UI_COPY.home.smritiCapsSummary)
                          : t(UI_COPY.home.hinglishTubeCapsSummary)}
                      </p>
                    )}

                    <p className="font-mono-editorial wrap-anywhere mt-4 text-xs leading-relaxed text-[var(--text-primary)]">
                      {flagshipProject.stack.join(' · ')}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                      {flagshipProject.liveUrl ? (
                        <a
                          href={flagshipProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-editorial inline-flex min-h-[44px] items-center gap-1.5 bg-[var(--brand-primary)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] whitespace-nowrap"
                        >
                          <span>{t(UI_COPY.home.openLiveApp)}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href={flagshipProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-editorial inline-flex min-h-[44px] items-center gap-1.5 bg-[var(--brand-primary)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] whitespace-nowrap"
                        >
                          <span>{t(UI_COPY.home.viewOnGithub)}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectProject(flagshipProject)}
                        className="focus-editorial inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] whitespace-nowrap"
                      >
                        {t(UI_COPY.home.readDossier)}
                      </button>
                      <Link
                        to="/projects"
                        className="focus-editorial group/link inline-flex min-h-[44px] items-center gap-1 px-2 text-xs font-semibold text-[var(--accent-link)] hover:underline whitespace-nowrap"
                      >
                        <span>{t(UI_COPY.home.allProjectsLink)}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Row 2 — Equal 2-Column Highlight Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-8 lg:gap-8">
            {EDITORIAL_HIGHLIGHTS.map((card, idx) => (
              <Reveal key={card.id} delayMs={120 + idx * 70} className="flex h-full min-w-0">
                <Link
                  to={card.to}
                  className="editorial-card editorial-card-interactive focus-editorial group flex h-full w-full flex-col overflow-hidden"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-secondary)]">
                    <img
                      src={card.media.src}
                      alt={t(card.title)}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="editorial-media-zoom h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono-editorial text-[11px] font-medium tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                      {t(card.kicker)}
                    </p>
                    <h3 className="font-serif-editorial mt-2 text-xl leading-snug font-bold text-[var(--text-primary)] sm:text-2xl">
                      <span className="headline-underline">{t(card.title)}</span>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {t(card.summary)}
                    </p>
                    <span className="mt-auto inline-flex min-h-[36px] items-center gap-1.5 pt-4 text-xs font-semibold text-[var(--accent-link)]">
                      <span>{t(card.ctaLabel)}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Companion Active Project Strips (PRJ-03: Smriti & PRJ-01: Startup Landing Page) */}
          {secondaryProjects.length > 0 && (
            <Reveal delayMs={180}>
              <div className="mt-6 space-y-4 lg:mt-8">
                {secondaryProjects.map((project) => (
                  <div
                    key={project.id}
                    className="editorial-card flex flex-col justify-between gap-5 p-5 sm:px-7 sm:py-6 md:flex-row md:items-center"
                  >
                    <div className="min-w-0 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span className="font-mono-editorial font-medium text-[var(--brand-primary)] tabular-nums">
                          {project.id} · {t(project.category)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-editorial wrap-anywhere">
                          {project.stack.join(' · ')}
                        </span>
                      </div>
                      <h3 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {t(project.description)}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="focus-editorial inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] whitespace-nowrap"
                      >
                        {t(UI_COPY.home.viewDetails)}
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-editorial inline-flex min-h-[44px] items-center gap-1.5 bg-[var(--brand-primary)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] whitespace-nowrap"
                        >
                          <span>{t(UI_COPY.home.liveSite)}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`focus-editorial inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-xs font-semibold transition-colors ${
                          project.liveUrl
                            ? 'px-2 text-[var(--accent-link)] hover:underline'
                            : 'bg-[var(--brand-primary)] px-4 text-white hover:bg-[var(--brand-hover)]'
                        }`}
                      >
                        <span>
                          {project.liveUrl ? t(UI_COPY.home.github) : t(UI_COPY.home.githubRepo)}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 04 / Grounded Snapshot Counters */}
      <section
        aria-labelledby="counters-heading"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]"
      >
        <div className="editorial-container py-14 sm:py-20">
          <h2 id="counters-heading" className="sr-only">
            {t(UI_COPY.home.snapshotSr)}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {IMPACT_COUNTERS.map((counter) => (
              <div
                key={counter.id}
                className="border-t-2 border-[var(--brand-primary)] pt-5"
              >
                <p className="font-serif-editorial text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  <AnimatedCounter target={counter.target} suffix={counter.suffix} />
                </p>
                <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                  {t(counter.label)}
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {t(counter.detail)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / Alternating 50/50 Split Spotlights (1-col mobile, 50/50 on tablet & desktop) */}
      <section
        aria-label="Builds and Global Horizons Spotlights"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)]"
      >
        <div className="editorial-container space-y-14 py-14 sm:space-y-16 sm:py-20 lg:space-y-20 lg:py-24">
          {SPLIT_SPOTLIGHTS.map((split) => (
            <Reveal key={split.id}>
              <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-8 lg:gap-14">
                <div
                  className={`order-1 md:col-span-6 ${
                    split.mediaFirst ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  {split.useBrowserFrame && split.screenshotSrc && split.displayDomain ? (
                    <BrowserMockupFrame
                      screenshotSrc={split.screenshotSrc}
                      addressLabel={split.displayDomain}
                      liveUrl={split.liveUrl}
                      alt={t(split.title)}
                      badgeText={t(split.media.badge)}
                      aspectClass="aspect-[4/3]"
                      lazy
                      onClick={
                        flagshipProject ? () => onSelectProject(flagshipProject) : undefined
                      }
                    />
                  ) : (
                    <MediaFrame
                      media={split.media}
                      onInspect={onInspectMedia}
                      aspectClass="aspect-[4/3]"
                      showCaption={false}
                      lazy
                    />
                  )}
                </div>

                <div
                  className={`order-2 md:col-span-6 ${
                    split.mediaFirst ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <p className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                    {t(split.kicker)}
                  </p>
                  <h2 className="font-serif-editorial type-section mt-3 font-bold text-[var(--text-primary)]">
                    {t(split.title)}
                  </h2>
                  <p className="type-body mt-4 max-w-xl text-[var(--text-secondary)]">
                    {t(split.description)}
                  </p>
                  <div className="mt-6 sm:mt-7">
                    <Link
                      to={split.to}
                      className="focus-editorial group inline-flex min-h-[46px] items-center gap-2 bg-[var(--brand-primary)] px-6 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)]"
                    >
                      <span>{t(split.ctaLabel)}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 06 / Editorial Pull-Quote */}
      <section aria-label="Pull-Quote" className="bg-[var(--bg-primary)]">
        <div className="editorial-container max-w-[900px] py-16 text-center sm:py-24">
          <Reveal>
            <span
              aria-hidden="true"
              className="font-serif-editorial block text-6xl leading-none font-bold text-[var(--brand-primary)] sm:text-7xl"
            >
              &ldquo;
            </span>
            <blockquote className="font-serif-editorial mt-2 text-[clamp(1.35rem,3vw,2rem)] leading-[1.42] italic text-[var(--text-primary)] [text-wrap:balance]">
              {t(UNIVERSE_IDENTITY.pullQuote).replace(/^“|”$/g, '')}
            </blockquote>
            <div className="mx-auto my-6 h-px w-20 bg-[var(--border-hairline)] sm:my-7" />
            <p className="font-mono-editorial text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              {UNIVERSE_IDENTITY.pullQuoteAuthor}
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
