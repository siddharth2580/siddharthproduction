import {Link} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {FOOTER_DATA, UI_COPY, type SocialLinkItem} from '../data/universeData';

function SocialIcon({id}: {id: SocialLinkItem['id']}) {
  switch (id) {
    case 'github':
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'reddit':
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="12" cy="14" r="7" />
          <path d="M12 7 14 3l4 1" />
          <circle cx="19" cy="4" r="1.2" />
          <circle cx="9.5" cy="13.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="13.5" r="0.9" fill="currentColor" stroke="none" />
          <path d="M9.5 16.5c.7.7 1.6 1 2.5 1s1.8-.3 2.5-1" />
          <path d="M5.2 12.2a1.7 1.7 0 1 1 1.6-2.9" />
          <path d="M18.8 12.2a1.7 1.7 0 1 0-1.6-2.9" />
        </svg>
      );
    case 'threads':
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M19 12a7 7 0 1 0-3.2 5.9" />
          <path d="M16 12c0-2.8-1.6-4.5-4-4.5-2.1 0-3.5 1.2-3.5 2.7 0 1.7 1.4 2.6 3.5 2.6 1.8 0 3.2.7 3.2 2.2 0 1.4-1.3 2.5-3.2 2.5-2 0-3.5-1.1-3.5-2.7" />
          <path d="M16 12v1.2a2.8 2.8 0 0 0 2.8 2.8" />
        </svg>
      );
    case 'x':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export function Footer() {
  const {t} = useLanguage();

  return (
    <footer className="w-full max-w-full overflow-x-clip border-t border-[var(--border-hairline)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors duration-450">
      <div className="editorial-container pt-14 pb-12 sm:pt-16 sm:pb-14">
        {/* Responsive Grid: 1-col Mobile -> 2-col Tablet -> 4-col Desktop */}
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Identity */}
          <div className="sm:col-span-2 lg:col-span-5 lg:pr-10">
            <Link
              to="/"
              className="focus-editorial font-serif-editorial inline-flex min-h-[44px] items-center text-xl font-bold tracking-[0.01em] text-[var(--text-primary)] transition-colors hover:text-[var(--brand-primary)]"
            >
              {FOOTER_DATA.brandTitle}
            </Link>
            <p className="mt-2.5 max-w-md text-sm leading-[1.7] text-[var(--text-secondary)]">
              {t(FOOTER_DATA.brandDescription)}
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h2 className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase">
              {t(UI_COPY.footer.explore)}
            </h2>
            <ul className="mt-3 space-y-0.5 text-sm">
              {FOOTER_DATA.exploreLinks.map((item) => (
                <li key={item.label.en}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="focus-editorial inline-flex min-h-[44px] w-full items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)] sm:w-auto"
                    >
                      {t(item.label)}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-editorial inline-flex min-h-[44px] w-full items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)] sm:w-auto"
                    >
                      {t(item.label)}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Projects & Ecosystem */}
          <div className="lg:col-span-3">
            <h2 className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase">
              {t(UI_COPY.footer.ecosystem)}
            </h2>
            <ul className="mt-3 space-y-0.5 text-sm">
              {FOOTER_DATA.highlightLinks.map((item) => (
                <li key={item.label.en}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-editorial inline-flex min-h-[44px] w-full items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)] sm:w-auto"
                    >
                      {t(item.label)}
                    </a>
                  ) : (
                    <Link
                      to={item.to || '/projects'}
                      className="focus-editorial inline-flex min-h-[44px] w-full items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)] sm:w-auto"
                    >
                      {t(item.label)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="sm:col-span-2 lg:col-span-2">
            <h2 className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase">
              {t(UI_COPY.footer.connect)}
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-0.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {FOOTER_DATA.socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-editorial group inline-flex min-h-[44px] w-full items-center gap-2.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)] sm:w-auto"
                  >
                    <span className="text-[var(--text-secondary)] transition-colors group-hover:text-[var(--brand-primary)]">
                      <SocialIcon id={social.id} />
                    </span>
                    <span>{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle Hairline Divider & Bottom Metadata Row */}
        <div className="mt-12 border-t border-[var(--border-hairline)] pt-7 sm:mt-14">
          <div className="flex flex-col justify-between gap-3 text-xs leading-relaxed text-[var(--text-secondary)] md:flex-row md:items-center">
            <p>© {new Date().getFullYear()} {FOOTER_DATA.brandTitle}. All rights reserved.</p>
            <p>{t(FOOTER_DATA.feedbackNote)}</p>
          </div>
        </div>

        {/* Prominent Centered Production Signature */}
        <div className="mt-10 text-center sm:mt-12">
          <p className="font-serif-editorial text-[clamp(0.95rem,2.4vw,1.15rem)] font-medium tracking-[0.18em] text-[var(--text-primary)]/85 uppercase sm:tracking-[0.24em]">
            {FOOTER_DATA.signature}
          </p>
        </div>
      </div>
    </footer>
  );
}
