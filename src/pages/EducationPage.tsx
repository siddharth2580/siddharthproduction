import {ArrowLeft, ArrowUpRight, Award, BookOpen, GraduationCap} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Reveal} from '../components/Reveal';
import {useLanguage} from '../context/LanguageContext';
import {
  CERTIFICATIONS,
  EDUCATION_MILESTONES,
  SPECIALIZED_TRAINING,
  UI_COPY,
} from '../data/universeData';

export function EducationPage() {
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
            <span className="text-[var(--brand-primary)]">{t(UI_COPY.nav.education)}</span>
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
          {t(UI_COPY.educationPage.title)}
        </h1>
        <p className="type-body mt-4 max-w-2xl text-[var(--text-secondary)]">
          {t(UI_COPY.educationPage.subtitle)}
        </p>
      </div>

      {/* Section 1: Exact Academic Record Timeline */}
      <section aria-labelledby="academic-heading" className="pt-12 sm:pt-14">
        <Reveal>
          <p className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
            {t(UI_COPY.educationPage.academicKicker)}
          </p>
          <h2
            id="academic-heading"
            className="font-serif-editorial type-section mt-2 font-bold text-[var(--text-primary)]"
          >
            {t(UI_COPY.educationPage.academicHeading)}
          </h2>
        </Reveal>

        <div className="relative ml-1.5 mt-8 border-l border-[var(--border-hairline)] pl-5 sm:mt-10 sm:pl-7 md:ml-3 md:pl-10">
          <div className="space-y-6 sm:space-y-7">
            {EDUCATION_MILESTONES.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 75}>
                <article className="editorial-card relative p-5 sm:p-7 md:p-9">
                  <span
                    className="absolute top-7 -left-[27px] h-3 w-3 rounded-full border-2 border-[var(--brand-primary)] bg-[var(--bg-primary)] sm:top-9 sm:-left-[35px] md:-left-[47px]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-hairline)] pb-4">
                    <span className="font-mono-editorial inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                      <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {item.period}
                    </span>

                    <div className="flex flex-wrap items-center gap-2 font-mono-editorial text-xs text-[var(--text-secondary)] sm:gap-3">
                      {item.status && <span>{t(item.status)}</span>}
                      {item.score && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                            {t(UI_COPY.educationPage.scoreLabel)}: {item.score}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div className="min-w-0">
                      <h3 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
                        {t(item.degreeOrProgram)}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold text-[var(--accent-link)]">
                        {item.institution}
                      </p>
                      <p className="type-body mt-3 max-w-3xl text-[var(--text-secondary)]">
                        {t(item.description)}
                      </p>
                    </div>

                    {item.score && (
                      <div className="w-fit shrink-0 border border-[var(--border-hairline)] bg-[var(--bg-secondary)] px-4 py-3 text-left sm:px-5 md:text-right">
                        <p className="font-mono-editorial text-[10px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                          {t(UI_COPY.educationPage.scoreLabel)}
                        </p>
                        <p className="font-serif-editorial mt-0.5 text-2xl font-bold text-[var(--brand-primary)] tabular-nums sm:text-3xl">
                          {item.score}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Specialized Training & Coursework (AccioJob) */}
      <section
        aria-labelledby="training-heading"
        className="mt-16 border-t border-[var(--border-hairline)] pt-14 sm:mt-20 sm:pt-16"
      >
        <Reveal>
          <p className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
            {t(UI_COPY.educationPage.trainingKicker)}
          </p>
          <h2
            id="training-heading"
            className="font-serif-editorial type-section mt-2 font-bold text-[var(--text-primary)]"
          >
            {t(UI_COPY.educationPage.trainingHeading)}
          </h2>
        </Reveal>

        <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
          {SPECIALIZED_TRAINING.map((course) => (
            <Reveal key={course.id} delayMs={70}>
              <article className="editorial-card border-t-2 border-t-[var(--brand-primary)] p-5 sm:p-7 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-hairline)] pb-4 sm:pb-5">
                  <span className="font-mono-editorial inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-primary)]">
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {course.id} · {course.platform}
                  </span>
                  <span className="font-mono-editorial text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                    {t(course.status)}
                  </span>
                </div>

                <div className="mt-5 sm:mt-6">
                  <h3 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
                    {t(course.program)}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--accent-link)]">
                    {course.platform}
                  </p>
                  <p className="type-body mt-3 max-w-3xl text-[var(--text-secondary)]">
                    {t(course.description)}
                  </p>
                </div>

                <div className="mt-7 border-t border-[var(--border-hairline)] pt-6 sm:mt-8">
                  <p className="font-mono-editorial text-[11px] font-medium tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                    {t(UI_COPY.educationPage.curriculumTracksLabel)}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-6">
                    {course.tracks.map((track) => (
                      <div
                        key={track.code}
                        className="border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-4 sm:p-5"
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono-editorial shrink-0 text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                            {track.code}
                          </span>
                          <h4 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
                            {t(track.title)}
                          </h4>
                        </div>
                        <p className="wrap-anywhere mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {track.topics.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 3: Verified Certifications */}
      <section
        aria-labelledby="certifications-heading"
        className="mt-16 border-t border-[var(--border-hairline)] pt-14 sm:mt-20 sm:pt-16"
      >
        <Reveal>
          <p className="font-mono-editorial text-xs font-medium tracking-[0.14em] text-[var(--brand-primary)] uppercase">
            {t(UI_COPY.educationPage.certsKicker)}
          </p>
          <h2
            id="certifications-heading"
            className="font-serif-editorial type-section mt-2 font-bold text-[var(--text-primary)]"
          >
            {t(UI_COPY.educationPage.certsHeading)}
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:gap-[30px]">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={idx * 85}>
              <article className="editorial-card flex h-full flex-col justify-between border-t-2 border-t-[var(--brand-primary)] p-5 sm:p-7 md:p-9">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                    <span className="font-mono-editorial inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-primary)] tabular-nums">
                      <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {cert.id}
                    </span>
                    <span className="font-mono-editorial text-xs text-[var(--text-secondary)]">
                      {t(UI_COPY.educationPage.issuedBy)}: {cert.issuer}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial mt-5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {t(cert.title)}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[var(--accent-link)]">
                    {cert.issuer}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t(cert.details)}
                  </p>

                  {cert.credentialId && (
                    <p className="font-mono-editorial wrap-anywhere mt-4 text-xs text-[var(--text-secondary)]">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                <div className="mt-7 border-t border-[var(--border-hairline)] pt-5">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-editorial inline-flex min-h-[44px] items-center gap-2 bg-[var(--brand-primary)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.educationPage.viewCertificate)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
