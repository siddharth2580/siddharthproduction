import {Film, Globe, Maximize2, Play} from 'lucide-react';
import {useEffect, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {UI_COPY, type MediaAsset} from '../data/universeData';

interface MediaFrameProps {
  media: MediaAsset;
  onInspect?: (media: MediaAsset) => void;
  className?: string;
  aspectClass?: string;
  showCaption?: boolean;
  lazy?: boolean;
  badgeText?: string;
  objectFit?: 'cover' | 'contain';
  bgClassName?: string;
}

export function MediaFrame({
  media,
  onInspect,
  className = '',
  aspectClass = 'aspect-[4/3]',
  showCaption = true,
  lazy = true,
  badgeText,
  objectFit = 'cover',
  bgClassName = 'bg-[var(--bg-secondary)]',
}: MediaFrameProps) {
  const {t} = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setVideoFailed(false);
    setPosterFailed(false);
  }, [media.src, media.poster]);

  const titleText = t(media.title);
  const captionText = t(media.caption);
  const activeBadge = badgeText ?? t(media.badge);

  const showImage = media.type === 'image' && Boolean(media.src) && !imgFailed;
  const showVideo = media.type === 'video' && Boolean(media.src) && !videoFailed;
  const showVideoFallbackPoster =
    media.type === 'video' && (!media.src || videoFailed) && Boolean(media.poster) && !posterFailed;

  const isClickable = Boolean(onInspect);
  const isInteractiveVideoCard = showVideo;

  const imgFitClass =
    objectFit === 'contain'
      ? 'h-full w-full object-contain p-5 sm:p-7'
      : 'editorial-media-zoom h-full w-full object-cover';

  const visualContent = (
    <div className={`relative w-full overflow-hidden ${bgClassName} ${aspectClass}`}>
      {showImage && (
        <img
          src={media.src}
          alt={titleText}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={imgFitClass}
        />
      )}

      {showVideo && (
        <video
          src={media.src}
          poster={media.poster || undefined}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          onError={() => setVideoFailed(true)}
          onAbort={() => setVideoFailed(true)}
          className="h-full w-full bg-[#121214] object-cover"
        />
      )}

      {showVideoFallbackPoster && (
        <img
          src={media.poster}
          alt={titleText}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setPosterFailed(true)}
          className="editorial-media-zoom h-full w-full object-cover"
        />
      )}

      {!showImage && !showVideo && !showVideoFallbackPoster && (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[var(--bg-secondary)] via-[var(--bg-primary)] to-[var(--bg-sandstone)]/35 p-6 text-center sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--brand-primary)]">
            {media.type === 'video' ? (
              <Film className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Globe className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <p className="font-serif-editorial mt-4 text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
            {titleText}
          </p>
          <p className="font-mono-editorial mt-1.5 text-xs text-[var(--text-secondary)]">
            {media.location}
          </p>
        </div>
      )}

      {!showVideo && objectFit !== 'contain' && (activeBadge || media.type === 'video') && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121214]/70 via-[#121214]/25 to-transparent"
        />
      )}

      {activeBadge && (
        <div
          className={`pointer-events-none absolute left-3 bg-[#121214]/85 px-3 py-1.5 backdrop-blur-xs sm:left-4 ${
            showVideo ? 'top-3 sm:top-4' : 'bottom-3 sm:bottom-4'
          }`}
        >
          <span className="font-mono-editorial text-[11px] font-medium tracking-[0.08em] text-white">
            {activeBadge}
          </span>
        </div>
      )}

      {media.type === 'video' && !showVideo && (
        <div className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-2 bg-[#121214]/82 px-3 py-1.5 text-white backdrop-blur-xs sm:right-4 sm:bottom-4">
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span className="font-mono-editorial text-[11px] tracking-[0.06em]">
            {t(UI_COPY.momentsPage.videoClipBadge)}
          </span>
        </div>
      )}

      {showVideo && isClickable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspect?.(media);
          }}
          className="focus-editorial absolute top-2.5 right-2.5 flex h-11 w-11 cursor-pointer items-center justify-center bg-[#121214]/82 text-white backdrop-blur-xs transition-colors hover:bg-[var(--brand-primary)] sm:top-3 sm:right-3"
          aria-label={`Open ${titleText} in lightbox`}
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );

  const captionBlock = showCaption && (
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
        <span className="min-w-0 truncate">
          {media.country} · {media.location}
        </span>
        <span className="font-mono-editorial shrink-0 tabular-nums">{media.date}</span>
      </div>
      <h3 className="font-serif-editorial mt-2 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
        <span className="headline-underline">{titleText}</span>
      </h3>
      <p className="wrap-anywhere mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        {captionText}
      </p>
    </div>
  );

  // For video cards with native controls, avoid nesting <video controls> inside a <button>
  if (isInteractiveVideoCard) {
    return (
      <div
        className={`editorial-card group flex flex-col overflow-hidden ${
          isClickable ? 'editorial-card-interactive' : ''
        } ${className}`}
      >
        {visualContent}
        {showCaption &&
          (isClickable ? (
            <button
              type="button"
              onClick={() => onInspect?.(media)}
              className="focus-editorial block w-full flex-1 cursor-pointer text-left"
              aria-label={`Inspect ${titleText}`}
            >
              {captionBlock}
            </button>
          ) : (
            captionBlock
          ))}
      </div>
    );
  }

  const cardBody = (
    <div
      className={`editorial-card group flex flex-col overflow-hidden ${
        isClickable ? 'editorial-card-interactive cursor-pointer' : ''
      } ${className}`}
    >
      {visualContent}
      {captionBlock}
    </div>
  );

  if (!isClickable) return cardBody;

  return (
    <button
      type="button"
      onClick={() => onInspect?.(media)}
      className="focus-editorial block h-full w-full text-left"
      aria-label={`Open ${titleText}`}
    >
      {cardBody}
    </button>
  );
}
