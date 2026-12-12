import {ArrowLeft, ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Reveal} from '../components/Reveal';
import {useLanguage} from '../context/LanguageContext';
import {
  ABOUT_STORY,
  TECHNICAL_TOOLKIT,
  UI_COPY,
  UNIVERSE_PILLARS,
} from '../data/universeData';

export function AboutPage() {
  const {t} = useLanguage();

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
            <span className="text-[var(--brand-primary)]">{t(UI_COPY.nav.about)}</span>
          </nav>

          <Link
            to="/"
            className="focus-editorial inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_COPY.nav.backToHome)}</span>
          </Link>
        </div>

        <h1 className="font-serif-editorial type-display mt-5 font-bold text-[var(--text-primary)] sm:mt-7">
          {t(UI_COPY.aboutPage.title)}
        </h1>
      </div>

      {/* Overview */}
      <section aria-labelledby="story-heading" className="border-b border-[var(--border-hairline)] py-12 sm:py-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-10">
            <div className="md:col-span-5">
              <p className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                {t(UI_COPY.aboutPage.overviewKicker)}
              </p>
              <blockquote
                id="story-heading"
                className="font-serif-editorial mt-4 text-[clamp(1.45rem,2.6vw,1.9rem)] leading-[1.32] italic text-[var(--text-primary)]"
              >
                {t(ABOUT_STORY.quote)}
              </blockquote>
            </div>

            <div className="type-body space-y-5 text-[var(--text-secondary)] md:col-span-7">
              {ABOUT_STORY.paragraphs.map((para, idx) => (
                <p key={idx}>{t(para)}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Verified Skills & Technical Stack */}
      <section aria-labelledby="toolkit-heading" className="border-b border-[var(--border-hairline)] py-12 sm:py-16">
        <Reveal>
          <p className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
            {t(UI_COPY.aboutPage.stackKicker)}
          </p>
          <h2
            id="toolkit-heading"
            className="font-serif-editorial type-section mt-2 font-bold text-[var(--text-primary)]"
          >
            {t(UI_COPY.aboutPage.stackHeading)}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {t(UI_COPY.aboutPage.stackSubtitle)}
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
          {TECHNICAL_TOOLKIT.map((group, idx) => (
            <Reveal key={group.code} delayMs={idx * 80}>
              <article className="editorial-card h-full p-5 sm:p-7">
                <span className="font-mono-editorial text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                  {group.code}
                </span>
                <h3 className="font-serif-editorial mt-3 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {t(group.title)}
                </h3>
                <ul className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                  {group.items.map((item, itemIdx) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <span className="wrap-anywhere">{item}</span>
                      <span className="font-mono-editorial shrink-0 text-xs text-[var(--text-secondary)] tabular-nums">
                        0{itemIdx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What Lives Here */}
      <section aria-labelledby="pillars-heading" className="pt-12 sm:pt-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                {t(UI_COPY.aboutPage.insideKicker)}
              </p>
              <h2
                id="pillars-heading"
                className="font-serif-editorial type-section mt-2 font-bold text-[var(--text-primary)]"
              >
                {t(UI_COPY.aboutPage.insideHeading)}
              </h2>
            </div>

            <Link
              to="/projects"
              className="focus-editorial group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--accent-link)] hover:underline"
            >
              <span>{t(UI_COPY.aboutPage.viewBuildsLink)}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
          {UNIVERSE_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.index} delayMs={idx * 85}>
              <article className="editorial-card flex h-full flex-col justify-between p-5 sm:p-7">
                <div>
                  <span className="font-mono-editorial text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-serif-editorial mt-3 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {t(pillar.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t(pillar.detail)}
                  </p>
                </div>
                <div className="mt-6 border-t border-[var(--border-hairline)] pt-3">
                  <Link
                    to={pillar.to}
                    className="focus-editorial group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[var(--accent-link)] hover:underline"
                  >
                    <span>{t(pillar.ctaLabel)}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
