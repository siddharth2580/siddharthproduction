import {ArrowUpRight, Lock} from 'lucide-react';
import {useEffect, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';

interface BrowserMockupFrameProps {
  screenshotSrc: string;
  addressLabel: string;
  liveUrl?: string;
  alt: string;
  badgeText?: string;
  aspectClass?: string;
  onClick?: () => void;
  className?: string;
  lazy?: boolean;
}

export function BrowserMockupFrame({
  screenshotSrc,
  addressLabel,
  liveUrl,
  alt,
  badgeText,
  aspectClass = 'aspect-[16/10]',
  onClick,
  className = '',
  lazy = false,
}: BrowserMockupFrameProps) {
  const {lang} = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [screenshotSrc]);

  const viewportContent = (
    <div className={`relative w-full overflow-hidden bg-[var(--bg-primary)] ${aspectClass}`}>
      {!imgFailed && screenshotSrc ? (
        <img
          src={screenshotSrc}
          alt={alt}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="editorial-media-zoom h-full w-full object-cover object-top"
        />
      ) : (
        /* Built-in High-Craft Editorial HinglishTube Interface Fallback Preview */
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#FAF9F6] via-[#FFFFFF] to-[#F3F0E8] p-5 text-[#2E2D29] dark:from-[#161519] dark:via-[#1B1A1F] dark:to-[#221F1A] dark:text-[#F4F2EE] sm:p-6">
          {/* Mock App Top Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center bg-[var(--brand-primary)] font-serif-editorial text-xs font-bold text-white">
                H
              </span>
              <span className="font-serif-editorial text-sm font-bold tracking-tight">
                HinglishTube
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono-editorial text-[10px]">
              <span className="border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[var(--text-secondary)]">
                {lang === 'hi' ? 'Roman Hinglish · English' : 'Roman Hinglish · English'}
              </span>
              <span className="bg-[var(--brand-primary)] px-2 py-0.5 text-white">
                SSE Live
              </span>
            </div>
          </div>

          {/* Mock Video Input Bar */}
          <div className="my-3 flex items-center justify-between gap-2 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-3 py-2">
            <span className="font-mono-editorial truncate text-[10px] text-[var(--text-secondary)]">
              youtube.com/watch?v=... · Short &amp; Long Transcript Modes
            </span>
            <span className="shrink-0 bg-[var(--brand-primary)] px-2.5 py-1 text-[10px] font-semibold text-white">
              {lang === 'hi' ? 'Notes Banao' : 'Generate Notes'}
            </span>
          </div>

          {/* Mock Structured Study Note Preview Columns */}
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-primary)]/90 p-3.5 sm:col-span-7">
              <div>
                <p className="font-mono-editorial text-[9px] tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                  {lang === 'hi' ? 'Concise Summary' : 'Concise Summary'}
                </p>
                <p className="font-serif-editorial mt-1 text-xs font-bold sm:text-sm">
                  {lang === 'hi'
                    ? 'YouTube Videos Se Seedhe Structured Study Notes'
                    : 'Structured Study Notes Directly From YouTube'}
                </p>
                <div className="mt-2.5 space-y-1.5 font-mono-editorial text-[10px] text-[var(--text-secondary)]">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--brand-primary)]">01:12</span>
                    <span className="truncate">
                      {lang === 'hi'
                        ? 'Timestamped important points & key takeaways'
                        : 'Timestamped important notes & key takeaways'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--brand-primary)]">06:40</span>
                    <span className="truncate">
                      {lang === 'hi'
                        ? 'Clear Hinglish / English explanations of key terms'
                        : 'Explained key terms in Hinglish or English'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 font-mono-editorial text-[9px] text-[var(--text-secondary)]">
                <span>MD · TXT · PDF (jsPDF)</span>
                <span>BYOK · Local Storage</span>
              </div>
            </div>

            <div className="hidden flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-secondary)]/85 p-3.5 sm:col-span-5 sm:flex">
              <div>
                <p className="font-mono-editorial text-[9px] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                  Providers
                </p>
                <ul className="mt-1.5 space-y-1 font-mono-editorial text-[10px] text-[var(--text-primary)]">
                  <li>Google Gemini</li>
                  <li>OpenAI · Anthropic</li>
                  <li>OpenRouter · Groq</li>
                </ul>
              </div>
              <p className="font-mono-editorial border-t border-[var(--border-hairline)] pt-2 text-[9px] text-[var(--text-secondary)]">
                Siddharth Production
              </p>
            </div>
          </div>
        </div>
      )}

      {badgeText && (
        <div className="pointer-events-none absolute bottom-3 left-3 bg-[#121214]/88 px-3 py-1 backdrop-blur-xs">
          <span className="font-mono-editorial text-[10px] font-medium tracking-[0.08em] text-white">
            {badgeText}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div
      className={`max-w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-secondary)] shadow-xs ${className}`}
    >
      {/* Editorial Browser Top Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-3 py-2 sm:gap-3 sm:px-3.5 sm:py-2.5">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-secondary)]/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-secondary)]/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-secondary)]/30" />
        </div>

        {/* Centered Address Pill */}
        <div className="flex min-w-0 flex-1 justify-center">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="focus-editorial inline-flex min-h-[34px] max-w-full items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1 font-mono-editorial text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
              aria-label={`Open ${addressLabel}`}
            >
              <Lock className="h-2.5 w-2.5 shrink-0 text-[var(--brand-primary)]" aria-hidden="true" />
              <span className="min-w-0 truncate">{addressLabel}</span>
              <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <div className="inline-flex min-h-[34px] max-w-full items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1 font-mono-editorial text-[11px] text-[var(--text-secondary)]">
              <Lock className="h-2.5 w-2.5 shrink-0 text-[var(--brand-primary)]" aria-hidden="true" />
              <span className="min-w-0 truncate">{addressLabel}</span>
            </div>
          )}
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
