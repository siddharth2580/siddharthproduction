import {Film, Globe, Maximize, Pause, Play, Volume2, VolumeX, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {UI_COPY, type MediaAsset} from '../data/universeData';

interface MediaLightboxProps {
  media: MediaAsset | null;
  onClose: () => void;
}

export function MediaLightbox({media, onClose}: MediaLightboxProps) {
  const {t} = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setIsPlaying(true);
    setIsMuted(true);
    setImgFailed(false);
    setVideoFailed(false);
  }, [media?.id]);

  useEffect(() => {
    if (!media) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [media, onClose]);

  const titleText = t(media?.title);
  const captionText = t(media?.caption);

  const showImage = media?.type === 'image' && Boolean(media.src) && !imgFailed;
  const showVideo = media?.type === 'video' && Boolean(media.src) && !videoFailed;
  const showPosterFallback =
    media?.type === 'video' && (!media.src || videoFailed) && Boolean(media.poster) && !imgFailed;

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleFullscreen = () => {
    const el = videoRef.current ?? containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      {media && (
        <motion.div
          key="lightbox-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.25, ease: [0.22, 1, 0.36, 1]}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121214]/82 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={onClose}
        >
          <motion.div
            ref={containerRef}
            key="lightbox-panel"
            initial={{opacity: 0, y: 12, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 8, scale: 0.98}}
            transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
            className="modal-viewport-panel w-full max-w-4xl overflow-y-auto border border-[var(--border-hairline)] bg-[var(--bg-primary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header with 44x44 Close Button */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-secondary)]">
                <span className="font-mono-editorial font-medium text-[var(--brand-primary)]">
                  {media.country}
                </span>
                <span aria-hidden="true">·</span>
                <span className="wrap-anywhere">{media.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-editorial tabular-nums">{media.date}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="focus-editorial flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                aria-label="Close Media Lightbox"
              >
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </div>

            {/* Viewport */}
            <div className="relative bg-[#121214]">
              {showImage && (
                <div className="relative aspect-[4/3] max-h-[56dvh] w-full overflow-hidden bg-[#121214] sm:max-h-[60dvh]">
                  <img
                    src={media.src}
                    alt={titleText}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={handleFullscreen}
                    className="focus-editorial absolute right-3 bottom-3 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 bg-[#121214]/84 px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#121214] sm:right-4 sm:bottom-4"
                    aria-label="Toggle fullscreen view"
                  >
                    <Maximize className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(UI_COPY.modal.fullscreen)}</span>
                  </button>
                </div>
              )}

              {showVideo && (
                <div>
                  <div className="aspect-video max-h-[52dvh] w-full bg-[#121214]">
                    <video
                      ref={videoRef}
                      src={media.src}
                      poster={media.poster || undefined}
                      autoPlay
                      loop
                      playsInline
                      controls
                      muted={isMuted}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onError={() => setVideoFailed(true)}
                      onAbort={() => setVideoFailed(true)}
                      className="h-full w-full bg-[#121214] object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 bg-[#1A191D] px-4 py-3 text-xs text-white sm:px-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="focus-editorial inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[var(--brand-primary)] px-4 font-medium text-white hover:bg-[var(--brand-hover)]"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t(UI_COPY.modal.pause)}</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t(UI_COPY.modal.play)}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        className="focus-editorial inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-white/20 px-4 text-white/90 hover:border-white/40 hover:text-white"
                      >
                        {isMuted ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t(UI_COPY.modal.unmute)}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t(UI_COPY.modal.mute)}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      className="focus-editorial inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-white/20 px-4 text-white/90 hover:border-white/40 hover:text-white"
                    >
                      <Maximize className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t(UI_COPY.modal.fullscreen)}</span>
                    </button>
                  </div>
                </div>
              )}

              {showPosterFallback && (
                <div className="relative aspect-[4/3] max-h-[56dvh] w-full overflow-hidden bg-[#121214] sm:max-h-[60dvh]">
                  <img
                    src={media.poster}
                    alt={titleText}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              {!showImage && !showVideo && !showPosterFallback && (
                <div className="flex flex-col items-center justify-center bg-[var(--bg-secondary)] px-6 py-14 text-center sm:px-8 sm:py-16">
                  <div className="flex h-14 w-14 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--brand-primary)]">
                    {media.type === 'video' ? (
                      <Film className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <Globe className="h-6 w-6" aria-hidden="true" />
                    )}
                  </div>
                  <p className="font-serif-editorial mt-5 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    {titleText}
                  </p>
                  <p className="wrap-anywhere mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                    {captionText}
                  </p>
                </div>
              )}
            </div>

            {/* Caption */}
            <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] p-5 sm:flex-row sm:items-end sm:p-6 md:p-8">
              <div className="min-w-0">
                <h2
                  id="lightbox-title"
                  className="font-serif-editorial text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
                >
                  {titleText}
                </h2>
                <p className="wrap-anywhere mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {captionText}
                </p>
              </div>
              <span className="font-mono-editorial shrink-0 text-xs text-[var(--text-secondary)] tabular-nums">
                {t(UI_COPY.modal.escClose)}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
