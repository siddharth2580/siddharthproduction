import {ArrowUpRight, FileCode2} from 'lucide-react';
import {useEffect, useState} from 'react';

interface VerityMockupFrameProps {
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

const PIPELINE_STEPS = [
  '.vty',
  'lexer',
  'parser',
  'type checker',
  'LLVM IR',
  'native',
  'tests',
];

export function VerityMockupFrame({
  screenshotSrc = '/images/verity-diagnostic.png',
  addressLabel = 'github.com/siddharth2580/VERITY',
  repoUrl = 'https://github.com/siddharth2580/VERITY',
  alt,
  badgeText,
  aspectClass = 'aspect-[4/3]',
  onClick,
  className = '',
  lazy = false,
}: VerityMockupFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [screenshotSrc]);

  const viewportContent = (
    <div
      className={`relative flex w-full flex-col justify-center overflow-hidden bg-[#0D0E11] px-4 pt-5 pb-11 sm:px-6 sm:pt-6 sm:pb-12 ${aspectClass}`}
    >
      {!imgFailed && screenshotSrc ? (
        <img
          src={screenshotSrc}
          alt={alt}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        /* Built-in Dark Code / Diagnostic Fallback Preview using real VERITY example syntax */
        <div className="flex w-full flex-col gap-3 font-mono-editorial text-[11px] leading-relaxed text-[#E4E4E7]">
          {/* Source snippet */}
          <div className="border border-white/10 bg-[#14161B] p-3 sm:p-3.5">
            <p className="mb-1.5 text-[10px] tracking-[0.12em] text-white/45 uppercase">
              examples/invalid_type.vty
            </p>
            <div className="space-y-0.5 overflow-x-auto text-[11px] whitespace-pre">
              <p>
                <span className="text-[#E06C75]">fn</span>{' '}
                <span className="text-[#61AFEF]">main</span>() -&gt;{' '}
                <span className="text-[#E5C07B]">Int</span> {'{'}
              </p>
              <p>
                {'  '}
                <span className="text-[#E06C75]">let</span> count:{' '}
                <span className="text-[#E5C07B]">Int</span> ={' '}
                <span className="text-[#D19A66]">true</span>;
              </p>
              <p>
                {'  '}
                <span className="text-[#E06C75]">return</span> count;
              </p>
              <p>{'}'}</p>
            </div>
          </div>

          {/* JSON Diagnostic */}
          <div className="border border-[#C82828]/40 bg-[#181214] p-3 sm:p-3.5">
            <p className="mb-1 flex items-center justify-between gap-2 text-[10px] tracking-[0.08em] uppercase">
              <span className="text-[#F87171]">E_TYPE_MISMATCH</span>
              <span className="text-white/45">--format json</span>
            </p>
            <p className="wrap-anywhere text-[10px] text-white/80 sm:text-[11px]">
              Expected <span className="text-[#E5C07B]">Int</span>, got{' '}
              <span className="text-[#D19A66]">Bool</span> — rejected before LLVM codegen.
            </p>
          </div>

          {/* Mini Pipeline Strip */}
          <div className="flex flex-wrap items-center gap-1.5 text-[9px] text-white/55 sm:text-[10px]">
            {PIPELINE_STEPS.map((step, i) => (
              <span key={step} className="inline-flex items-center gap-1.5">
                <span className={step === 'type checker' ? 'text-[#F87171]' : 'text-white/75'}>
                  {step}
                </span>
                {i < PIPELINE_STEPS.length - 1 && (
                  <span aria-hidden="true" className="text-white/25">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {badgeText && (
        <div className="pointer-events-none absolute bottom-3 left-3 border border-white/12 bg-[#121214]/92 px-3 py-1 backdrop-blur-xs">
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

        <div className="flex min-w-0 flex-1 justify-center">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="focus-editorial inline-flex min-h-[34px] max-w-full items-center gap-1.5 rounded-full border border-white/14 bg-[#0B0B0D] px-3 py-1 font-mono-editorial text-[11px] text-white/80 transition-colors hover:border-[#C82828] hover:text-white"
            aria-label={`Open ${addressLabel}`}
          >
            <FileCode2 className="h-2.5 w-2.5 shrink-0 text-[#C82828]" aria-hidden="true" />
            <span className="min-w-0 truncate">{addressLabel}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="hidden w-10 shrink-0 sm:block" aria-hidden="true" />
      </div>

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
