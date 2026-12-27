import {ArrowUp, ArrowUpRight, Terminal, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';

interface SmritiMockupFrameProps {
  screenshotSrc?: string;
  addressLabel?: string;
  repoUrl?: string;
  alt: string;
  badgeText?: string;
  aspectClass?: string;
  onClick?: () => void;
  className?: string;
  lazy?: boolean;
}

const QUICK_COMMANDS = ['vs code khol de', 'yt khol de', 'downloads kholo', 'pc'];

export function SmritiMockupFrame({
  screenshotSrc = '/images/smriti-bar.png',
  addressLabel = 'github.com/siddharth2580/smriti',
  repoUrl = 'https://github.com/siddharth2580/smriti',
  alt,
  badgeText,
  aspectClass = 'aspect-[16/10]',
  onClick,
  className = '',
  lazy = false,
}: SmritiMockupFrameProps) {
  const {lang} = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [screenshotSrc]);

  const viewportContent = (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#0B0B0D] px-5 pt-7 pb-12 sm:px-8 sm:pt-9 sm:pb-14 ${aspectClass}`}
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 52% at 50% 46%, rgba(200, 90, 56, 0.14) 0%, rgba(11, 11, 13, 0) 70%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-[540px] flex-col items-center">
        <p className="font-mono-editorial mb-4 text-[10px] tracking-[0.24em] text-white/55 uppercase sm:text-[11px]">
          ✦ S M R I T I ✦ · Windows 11
        </p>

        {!imgFailed && screenshotSrc ? (
          <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#000000] p-2.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] sm:p-3.5">
            <img
              src={screenshotSrc}
              alt={alt}
              loading={lazy ? 'lazy' : 'eager'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="mx-auto h-auto w-full object-contain"
            />
          </div>
        ) : (
          /* Built-in Dark UI Fallback recreating the "Ask Smriti" floating command bar */
          <div
            role="img"
            aria-label="Ask Smriti floating command bar preview"
            className="flex w-full items-center gap-3 rounded-full border border-white/18 bg-[#252426] px-5 py-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] sm:px-6 sm:py-3.5"
          >
            <span className="h-5 w-px shrink-0 bg-white/80" aria-hidden="true" />
            <span className="flex-1 truncate font-sans-editorial text-sm text-white/60 sm:text-base">
              Ask Smriti
            </span>
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C95C3B] text-white sm:h-9 sm:w-9"
              aria-hidden="true"
            >
              <ArrowUp className="h-4 w-4 stroke-[2.2]" />
            </span>
            <X className="h-4 w-4 shrink-0 text-white/55" aria-hidden="true" />
          </div>
        )}

        {/* Quick Command Examples */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {QUICK_COMMANDS.map((cmd) => (
            <span
              key={cmd}
              className="border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono-editorial text-[10px] text-white/75 sm:text-[11px]"
            >
              {cmd}
            </span>
          ))}
        </div>

        <p className="mt-3 text-center font-mono-editorial text-[10px] text-white/45 sm:text-[11px]">
          {lang === 'hi'
            ? 'bar.pyw floating bar · smriti.py terminal mode'
            : 'bar.pyw floating bar · smriti.py terminal mode'}
        </p>
      </div>

      {badgeText && (
        <div className="pointer-events-none absolute bottom-3 left-3 bg-[#121214]/92 px-3 py-1 border border-white/12 backdrop-blur-xs">
          <span className="font-mono-editorial text-[10px] font-medium tracking-[0.08em] text-white">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div
      className={`max-w-full overflow-hidden border border-white/10 bg-[#141417] shadow-xs ${className}`}
    >
      {/* Sleek Dark Editorial Frame Top Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#19191D] px-3 py-2 sm:gap-3 sm:px-3.5 sm:py-2.5">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        </div>

        {/* Centered Repository Pill Link */}
        <div className="flex min-w-0 flex-1 justify-center">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="focus-editorial inline-flex min-h-[34px] max-w-full items-center gap-1.5 rounded-full border border-white/14 bg-[#0B0B0D] px-3 py-1 font-mono-editorial text-[11px] text-white/80 transition-colors hover:border-[#C82828] hover:text-white"
            aria-label={`Open ${addressLabel}`}
          >
            <Terminal className="h-2.5 w-2.5 shrink-0 text-[#C95C3B]" aria-hidden="true" />
            <span className="min-w-0 truncate">{addressLabel}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="hidden w-10 shrink-0 sm:block" aria-hidden="true" />
      </div>

      {/* Viewport */}
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="focus-editorial block w-full cursor-pointer text-left"
          aria-label={`Open ${alt} details`}
        >
          {viewportContent}
        </button>
      ) : (
        viewportContent
      )}
    </div>
  );
}
