import {ArrowUpRight, Check, FileCode2, Globe, ShieldCheck, Square, Terminal, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {UI_COPY, type ProjectItem, type VerityGalleryItem} from '../data/universeData';
import {BrowserMockupFrame} from './BrowserMockupFrame';
import {SmritiMockupFrame} from './SmritiMockupFrame';
import {VerityMockupFrame} from './VerityMockupFrame';

function VerityGalleryCard({item}: {item: VerityGalleryItem}) {
  const {t} = useLanguage();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [item.src]);

  return (
    <figure className="flex flex-col overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-secondary)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0E11]">
        {!failed ? (
          <img
            src={item.src}
            alt={t(item.title)}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-contain"
          />
        ) : item.fallbackKind === 'diagnostic' ? (
          <div className="flex h-full w-full flex-col justify-center p-4 font-mono-editorial text-[10px] leading-relaxed text-white/85">
            <span className="text-[#F87171]">E_TYPE_MISMATCH</span>
            <span className="mt-1 text-white/60">examples/invalid_type.vty:2</span>
            <span className="mt-1.5 text-white/80">Expected Int, got Bool</span>
          </div>
        ) : item.fallbackKind === 'tests' ? (
          <div className="flex h-full w-full flex-col justify-center p-4 font-mono-editorial text-[10px] leading-relaxed text-white/85">
            <span className="text-white/60">$ .\examples\safe_divide.exe</span>
            <span className="mt-0.5 text-[#E5C07B]">Exit code: 5</span>
            <span className="mt-2 text-[#98C379]">24 passed in 1.74s</span>
          </div>
        ) : (
          <div className="flex h-full w-full flex-col justify-center p-4 font-mono-editorial text-[10px] leading-relaxed text-white/85 whitespace-pre overflow-x-auto">
            <span className="text-[#E06C75]">fn</span>{' '}
            <span className="text-[#61AFEF]">safe_divide</span>(a, b) {'{'}{'\n'}
            {'  '}
            <span className="text-[#E06C75]">require</span> b != 0;{'\n'}
            {'  '}
            <span className="text-[#E06C75]">return</span> a / b;{'\n'}
            {'}'}
          </div>
        )}
      </div>
      <figcaption className="flex-1 p-3.5">
        <p className="font-serif-editorial text-sm font-semibold text-[var(--text-primary)]">
          {t(item.title)}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
          {t(item.caption)}
        </p>
      </figcaption>
    </figure>
  );
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const {t} = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.25, ease: [0.22, 1, 0.36, 1]}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121214]/78 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dossier-title"
          onClick={onClose}
        >
          <motion.div
            key="project-panel"
            initial={{opacity: 0, y: 12, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 8, scale: 0.98}}
            transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
            className="modal-viewport-panel w-full max-w-3xl overflow-y-auto border border-[var(--border-hairline)] bg-[var(--bg-primary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 font-mono-editorial text-xs">
                <span className="font-medium text-[var(--brand-primary)] tabular-nums">
                  {project.id}
                </span>
                <span className="text-[var(--text-secondary)]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[var(--text-secondary)]">{t(project.category)}</span>
                <span className="text-[var(--text-secondary)]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[var(--text-secondary)] tabular-nums">
                  {t(project.status)} · {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="focus-editorial flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                aria-label="Close Project Dossier"
              >
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </div>

            {/* Lead Preview Visual */}
            {project.smritiDossier ? (
              <div className="border-b border-[var(--border-hairline)] bg-[#121215] p-4 sm:p-6 md:p-7">
                <SmritiMockupFrame
                  screenshotSrc={project.screenshotSrc || project.media.src}
                  addressLabel={project.displayDomain || 'github.com/siddharth2580/smriti'}
                  repoUrl={project.githubUrl}
                  alt={project.title}
                  badgeText={t(project.media.badge)}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            ) : project.verityDossier ? (
              <div className="border-b border-[var(--border-hairline)] bg-[#121215] p-4 sm:p-6 md:p-7">
                <VerityMockupFrame
                  screenshotSrc={project.screenshotSrc || project.media.src}
                  addressLabel={project.displayDomain || 'github.com/siddharth2580/VERITY'}
                  repoUrl={project.githubUrl}
                  alt={project.title}
                  badgeText={t(project.media.badge)}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            ) : project.screenshotSrc && project.displayDomain ? (
              <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-4 sm:p-6 md:p-7">
                <BrowserMockupFrame
                  screenshotSrc={project.screenshotSrc}
                  addressLabel={project.displayDomain}
                  liveUrl={project.liveUrl}
                  alt={project.title}
                  badgeText={t(project.media.badge)}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            ) : (
              <div
                className={`relative aspect-[16/9] max-h-[280px] w-full overflow-hidden border-b border-[var(--border-hairline)] ${
                  project.mediaFit === 'contain' ? 'bg-[#000000]' : 'bg-[var(--bg-secondary)]'
                }`}
              >
                {!imgFailed && project.media.src ? (
                  <img
                    src={project.media.src}
                    alt={project.title}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className={
                      project.mediaFit === 'contain'
                        ? 'h-full w-full object-contain p-6 sm:p-10'
                        : 'h-full w-full object-cover'
                    }
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[var(--bg-secondary)] via-[var(--bg-primary)] to-[var(--bg-sandstone)]/35 p-6 text-center">
                    <div className="flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--brand-primary)]">
                      {project.mediaFit === 'contain' ? (
                        <Terminal className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Globe className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <p className="font-serif-editorial mt-3 text-lg font-semibold text-[var(--text-primary)]">
                      {project.title}
                    </p>
                  </div>
                )}
                {project.mediaFit !== 'contain' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121214]/65 to-transparent"
                  />
                )}
                {project.media.badge && (
                  <div className="pointer-events-none absolute bottom-4 left-4 bg-[#121214]/85 px-3 py-1.5 backdrop-blur-xs sm:left-6 md:left-9">
                    <span className="font-mono-editorial text-[11px] font-medium tracking-[0.08em] text-white">
                      {t(project.media.badge)}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Dossier Content */}
            <div className="p-5 sm:p-7 md:p-9">
              <div>
                <h2
                  id="project-dossier-title"
                  className="font-serif-editorial type-section font-bold text-[var(--text-primary)]"
                >
                  {project.title}
                </h2>
                {project.tagline && (
                  <p className="font-serif-editorial mt-1.5 text-base italic text-[var(--brand-primary)]">
                    {t(project.tagline)}
                  </p>
                )}
              </div>

              <p className="mt-5 text-base leading-relaxed text-[var(--text-primary)]">
                {t(project.description)}
              </p>

              {/* Overview */}
              <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                  {t(UI_COPY.modal.overview)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t(project.overview)}
                </p>
              </div>

              {/* Structured Flagship Dossier */}
              {project.dossier && (
                <>
                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      {t(UI_COPY.modal.processingModes)}
                    </h3>
                    <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {project.dossier.modes.map((mode) => (
                        <div
                          key={mode.title.en}
                          className="border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-4"
                        >
                          <p className="font-serif-editorial text-lg font-semibold text-[var(--text-primary)]">
                            {t(mode.title)}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {t(mode.detail)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                        {t(UI_COPY.modal.byokProviders)}
                      </h3>
                      <p className="font-mono-editorial mt-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                        {project.dossier.providers.join(' · ')}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                        {t(UI_COPY.modal.exportFormats)}
                      </h3>
                      <p className="font-mono-editorial mt-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                        {project.dossier.exports.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                        {t(UI_COPY.modal.outputStructure)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.dossier.outputSections.map((s) => t(s)).join(' · ')}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                        {t(UI_COPY.modal.streamingStorage)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {t(project.dossier.streamingAndStorage)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-5">
                    <div className="flex items-start gap-3">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-mono-editorial text-[11px] font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                          {t(UI_COPY.modal.privacyHeading)}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {t(project.dossier.privacy)}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Structured Smriti Dossier (Features Table, Setup Steps, Privacy, Roadmap) */}
              {project.smritiDossier && (
                <>
                  {/* Features & Commands Table */}
                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      {t(UI_COPY.modal.featuresTableHeading)}
                    </h3>
                    <div className="mt-3.5 overflow-x-auto border border-[var(--border-hairline)]">
                      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                        <thead className="bg-[var(--bg-secondary)] font-mono-editorial text-[11px] tracking-[0.08em] text-[var(--text-secondary)] uppercase">
                          <tr className="border-b border-[var(--border-hairline)]">
                            <th className="px-4 py-2.5 font-medium">{t(UI_COPY.modal.featureCol)}</th>
                            <th className="px-4 py-2.5 font-medium">{t(UI_COPY.modal.englishCol)}</th>
                            <th className="px-4 py-2.5 font-medium">{t(UI_COPY.modal.hinglishCol)}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-hairline)]">
                          {project.smritiDossier.features.map((row) => (
                            <tr key={row.feature.en} className="bg-[var(--bg-primary)]">
                              <td className="px-4 py-2.5 font-medium text-[var(--text-primary)]">
                                {t(row.feature)}
                              </td>
                              <td className="px-4 py-2.5 font-mono-editorial text-xs text-[var(--text-secondary)]">
                                {row.english}
                              </td>
                              <td className="px-4 py-2.5 font-mono-editorial text-xs text-[var(--brand-primary)]">
                                {row.hinglish}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Setup Steps */}
                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      {t(UI_COPY.modal.setupHeading)}
                    </h3>
                    <div className="mt-3.5 space-y-3">
                      {project.smritiDossier.setup.map((item) => (
                        <div
                          key={item.step}
                          className="border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-4"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono-editorial text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                              {item.step}
                            </span>
                            <p className="font-serif-editorial text-base font-semibold text-[var(--text-primary)]">
                              {t(item.title)}
                            </p>
                          </div>
                          {item.command && (
                            <pre className="mt-2.5 overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-3 font-mono-editorial text-xs leading-relaxed text-[var(--text-primary)]">
                              <code>{item.command}</code>
                            </pre>
                          )}
                          {item.note && (
                            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {t(item.note)}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Privacy Note */}
                  <div className="mt-7 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-5">
                    <div className="flex items-start gap-3">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-mono-editorial text-[11px] font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                          {t(UI_COPY.modal.privacyNoteHeading)}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {t(project.smritiDossier.privacy)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Roadmap */}
                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      {t(UI_COPY.modal.roadmapHeading)}
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {project.smritiDossier.roadmap.map((item) => (
                        <li
                          key={item.label.en}
                          className="flex items-center gap-2.5 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm"
                        >
                          {item.done ? (
                            <Check
                              className="h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={
                              item.done
                                ? 'font-medium text-[var(--text-primary)]'
                                : 'text-[var(--text-secondary)]'
                            }
                          >
                            {t(item.label)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {/* Structured VERITY Dossier (Pipeline, Gallery, Quick Start, Key Docs, Out of Scope) */}
              {project.verityDossier && (
                <>
                  {/* Compiler Pipeline */}
                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      {t(UI_COPY.modal.pipelineHeading)}
                    </h3>
                    <div className="mt-3.5 flex flex-wrap items-center gap-2 font-mono-editorial text-xs">
                      {project.verityDossier.pipeline.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-2">
                          <span className="border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[var(--text-primary)]">
                            {step}
                          </span>
                          {i < project.verityDossier!.pipeline.length - 1 && (
                            <span aria-hidden="true" className="text-[var(--brand-primary)]">
                              →
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Optional Screenshot Gallery */}
                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      {t(UI_COPY.modal.screenshotsHeading)}
                    </h3>
                    <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {project.verityDossier.gallery.map((item) => (
                        <VerityGalleryCard key={item.id} item={item} />
                      ))}
                    </div>
                  </div>

                  {/* Quick Start Commands */}
                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      {t(UI_COPY.modal.quickStartHeading)}
                    </h3>
                    <pre className="mt-3.5 overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-4 font-mono-editorial text-xs leading-relaxed text-[var(--text-primary)]">
                      <code>{project.verityDossier.quickStartCommands.join('\n')}</code>
                    </pre>
                  </div>

                  {/* Key Docs */}
                  <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                      {t(UI_COPY.modal.keyDocsHeading)}
                    </h3>
                    <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {project.verityDossier.keyDocs.map((doc) => (
                        <a
                          key={doc.label}
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-editorial group flex items-center justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 py-3 transition-colors hover:border-[var(--brand-primary)]"
                        >
                          <div className="min-w-0">
                            <p className="flex items-center gap-2 font-mono-editorial text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--brand-primary)]">
                              <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" aria-hidden="true" />
                              <span className="truncate">{doc.label}</span>
                            </p>
                            <p className="mt-1 text-xs text-[var(--text-secondary)]">
                              {t(doc.note)}
                            </p>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--brand-primary)]" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Out of Scope (Honest V1 Note) */}
                  <div className="mt-7 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-5">
                    <h3 className="font-mono-editorial text-[11px] font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                      {t(UI_COPY.modal.outOfScopeHeading)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {t(project.verityDossier.outOfScope)}
                    </p>
                  </div>
                </>
              )}

              {/* Standalone Privacy Note (for projects without full dossier) */}
              {!project.dossier && !project.smritiDossier && !project.verityDossier && project.privacyNote && (
                <div className="mt-7 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-mono-editorial text-[11px] font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                        {t(UI_COPY.modal.privacyNoteHeading)}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {t(project.privacyNote)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Key Capabilities */}
              <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                  {t(UI_COPY.modal.keyCapabilities)}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((point, index) => (
                    <li
                      key={point.en}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="font-mono-editorial mt-0.5 text-xs text-[var(--brand-primary)] tabular-nums">
                        0{index + 1}
                      </span>
                      <span>{t(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-7 border-t border-[var(--border-hairline)] pt-6">
                <h3 className="font-mono-editorial text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                  {t(UI_COPY.modal.techStack)}
                </h3>
                <p className="font-mono-editorial wrap-anywhere mt-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  {project.stack.join(' · ')}
                </p>
              </div>

              {/* Direct External Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-editorial inline-flex min-h-[44px] items-center gap-2 bg-[var(--brand-primary)] px-6 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] whitespace-nowrap"
                    >
                      <span>{t(UI_COPY.home.openLiveApp)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`focus-editorial inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap text-xs font-semibold transition-colors ${
                      project.liveUrl
                        ? 'border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-5 text-[var(--text-primary)] hover:border-[var(--brand-primary)]'
                        : 'bg-[var(--brand-primary)] px-6 text-white hover:bg-[var(--brand-hover)]'
                    }`}
                  >
                    <span>
                      {project.liveUrl ? t(UI_COPY.home.githubRepo) : t(UI_COPY.home.viewOnGithub)}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="focus-editorial inline-flex min-h-[44px] cursor-pointer items-center px-2 font-mono-editorial text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {t(UI_COPY.modal.escClose)}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
