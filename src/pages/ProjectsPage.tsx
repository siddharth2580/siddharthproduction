import {ArrowLeft, ArrowUpRight, FolderPlus, ShieldCheck} from 'lucide-react';
import {Link} from 'react-router-dom';
import {BrowserMockupFrame} from '../components/BrowserMockupFrame';
import {MediaFrame} from '../components/MediaFrame';
import {Reveal} from '../components/Reveal';
import {useLanguage} from '../context/LanguageContext';
import {PROJECTS, UI_COPY, type MediaAsset, type ProjectItem} from '../data/universeData';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
  onInspectMedia: (media: MediaAsset) => void;
}

export function ProjectsPage({onSelectProject, onInspectMedia}: ProjectsPageProps) {
  const {t} = useLanguage();
  const flagshipProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const otherProjects = PROJECTS.filter((p) => p.id !== flagshipProject?.id);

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
            <span className="text-[var(--brand-primary)]">{t(UI_COPY.nav.projects)}</span>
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
          {t(UI_COPY.projectsPage.title)}
        </h1>
        <p className="type-body mt-4 max-w-2xl text-[var(--text-secondary)]">
          {t(UI_COPY.projectsPage.subtitle)}
        </p>
      </div>

      {/* Lead Flagship Feature: PRJ-02 HinglishTube inside Editorial Browser Frame */}
      {flagshipProject && (
        <Reveal delayMs={40} className="mt-10 sm:mt-12">
          <article className="editorial-card overflow-hidden border-t-2 border-t-[var(--brand-primary)]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex items-center border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-4 sm:p-6 md:p-7 lg:col-span-5 lg:border-r lg:border-b-0">
                <BrowserMockupFrame
                  screenshotSrc={flagshipProject.screenshotSrc || flagshipProject.media.src}
                  addressLabel={flagshipProject.displayDomain || 'hinglishtube.vercel.app'}
                  liveUrl={flagshipProject.liveUrl}
                  alt={flagshipProject.title}
                  badgeText={t(flagshipProject.media.badge)}
                  aspectClass="aspect-[4/3]"
                  onClick={() => onSelectProject(flagshipProject)}
                  className="w-full"
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-7 md:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                    <span className="font-mono-editorial text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                      {flagshipProject.id} · {t(flagshipProject.category)}
                    </span>
                    <span className="font-mono-editorial text-xs text-[var(--text-secondary)] tabular-nums">
                      {t(flagshipProject.status)} · {flagshipProject.year}
                    </span>
                  </div>

                  <h2 className="font-serif-editorial type-section mt-5 font-bold text-[var(--text-primary)]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(flagshipProject)}
                      className="focus-editorial cursor-pointer text-left"
                    >
                      <span className="headline-underline">{flagshipProject.title}</span>
                    </button>
                  </h2>

                  {flagshipProject.tagline && (
                    <p className="font-serif-editorial mt-1.5 text-base italic text-[var(--brand-primary)]">
                      {t(flagshipProject.tagline)}
                    </p>
                  )}

                  <p className="type-body mt-4 text-[var(--text-secondary)]">
                    {t(flagshipProject.description)}
                  </p>

                  {flagshipProject.dossier && (
                    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono-editorial text-[11px] tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                          {t(UI_COPY.projectsPage.dualModesLabel)}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {t(UI_COPY.projectsPage.dualModesText)}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-editorial text-[11px] tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                          {t(UI_COPY.projectsPage.byokExportsLabel)}
                        </p>
                        <p className="wrap-anywhere mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {flagshipProject.dossier.providers.join(', ')} ·{' '}
                          {flagshipProject.dossier.exports.join(', ')}.
                        </p>
                      </div>
                    </div>
                  )}

                  {flagshipProject.dossier && (
                    <div className="mt-5 flex items-start gap-2.5 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[var(--text-primary)]">
                          {t(UI_COPY.projectsPage.privacyStrong)}
                        </strong>{' '}
                        {t(UI_COPY.projectsPage.privacyText)}
                      </span>
                    </div>
                  )}

                  <p className="font-mono-editorial wrap-anywhere mt-5 text-xs leading-relaxed text-[var(--text-primary)]">
                    {flagshipProject.stack.join(' · ')}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-6">
                  <a
                    href={flagshipProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-editorial inline-flex min-h-[44px] items-center gap-1.5 bg-[var(--brand-primary)] px-6 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.home.openLiveApp)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject(flagshipProject)}
                    className="focus-editorial inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] whitespace-nowrap"
                  >
                    {t(UI_COPY.projectsPage.openDossier)}
                  </button>

                  <a
                    href={flagshipProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-editorial inline-flex min-h-[44px] items-center gap-1 px-2.5 text-xs font-semibold text-[var(--accent-link)] hover:underline whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.home.githubRepo)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      )}

      {/* Companion Active Build (PRJ-01) + Open Expansion Slot */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8">
        {otherProjects.map((project, idx) => (
          <Reveal key={project.id} delayMs={80 + idx * 70} className="lg:col-span-8">
            <article className="editorial-card editorial-card-interactive group grid h-full grid-cols-1 overflow-hidden md:grid-cols-12">
              <div className="md:col-span-5">
                <MediaFrame
                  media={project.media}
                  onInspect={onInspectMedia}
                  aspectClass="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[220px]"
                  showCaption={false}
                  lazy
                  className="h-full border-0 shadow-none"
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-7 md:col-span-7 md:p-9">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                    <span className="font-mono-editorial text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                      {project.id} · {t(project.category)}
                    </span>
                    <span className="font-mono-editorial text-xs text-[var(--text-secondary)] tabular-nums">
                      {t(project.status)} · {project.year}
                    </span>
                  </div>

                  <h2 className="font-serif-editorial mt-5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="focus-editorial cursor-pointer text-left"
                    >
                      <span className="headline-underline">{project.title}</span>
                    </button>
                  </h2>

                  <p className="type-body mt-3 text-[var(--text-secondary)]">
                    {t(project.description)}
                  </p>

                  <p className="font-mono-editorial wrap-anywhere mt-5 text-xs text-[var(--text-primary)]">
                    {project.stack.join(' · ')}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="focus-editorial inline-flex min-h-[44px] cursor-pointer items-center bg-[var(--brand-primary)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] whitespace-nowrap"
                  >
                    {t(UI_COPY.projectsPage.openDossier)}
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-editorial inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.projectsPage.liveUrl)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-editorial inline-flex min-h-[44px] items-center gap-1 px-2.5 text-xs font-semibold text-[var(--accent-link)] hover:underline whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.home.github)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        {/* Honest Open Slot for Future Builds */}
        <Reveal delayMs={140} className="lg:col-span-4">
          <aside className="flex h-full flex-col justify-between border border-dashed border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-5 sm:p-7 md:p-9">
            <div>
              <div className="flex h-11 w-11 items-center justify-center bg-[var(--bg-primary)] text-[var(--brand-primary)] shadow-xs">
                <FolderPlus className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-mono-editorial mt-5 text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                {t(UI_COPY.projectsPage.openSlotKicker)}
              </p>
              <h2 className="font-serif-editorial mt-2 text-2xl font-bold text-[var(--text-primary)]">
                {t(UI_COPY.projectsPage.openSlotTitle)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t(UI_COPY.projectsPage.openSlotBody)}
              </p>
            </div>
            <p className="font-mono-editorial mt-6 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-secondary)] tabular-nums">
              {t(UI_COPY.projectsPage.activeCountLabel)}
            </p>
          </aside>
        </Reveal>
      </div>
    </div>
  );
}
