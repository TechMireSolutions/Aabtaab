import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DEFAULT_SITE_NAME } from "@/lib/constants";

interface HeroSectionProps {
  siteName?: string;
  subtitle?: string;
  title?: string;
  description?: string;
  heroImage?: string | null;
  heroImageAlt?: string;
  enrollingBadge?: string;
  cta1Label?: string;
  cta1Link?: string;
  cta2Label?: string;
  cta2Link?: string;
  courseCount?: number;
  scholarCount?: number;
  studentStat?: string;
  studentLabel?: string;
}

const DEFAULT_LINES = ["Learn Quran, Fiqh &", "More From Shia", "Scholars."];

function StatIcon({ label }: { label: string }) {
  const paths: Record<string, string> = {
    Students:
      "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    Courses:
      "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
    Scholars:
      "M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5",
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="size-3.5 text-brand-700 dark:text-brand-400"
    >
      <path d={paths[label] ?? paths.Students} />
    </svg>
  );
}

export default function HeroSection({
  siteName = DEFAULT_SITE_NAME,
  subtitle,
  title,
  description,
  heroImage,
  heroImageAlt,
  enrollingBadge,
  cta1Label = "Explore Courses",
  cta1Link = "/online-courses",
  cta2Label = "Our Services",
  cta2Link = "/services",
  courseCount,
  scholarCount,
  studentStat,
  studentLabel = "Students",
}: HeroSectionProps) {
  const resolvedSubtitle =
    subtitle ?? `${siteName} — Faith. Knowledge. Access.`;
  const resolvedDescription =
    description ??
    `At ${siteName}, we bring accessible and affordable Shia Islamic education to everyone, no matter where you are in the world.`;

  const displayCourseCount =
    courseCount && courseCount > 0 ? `${courseCount}+` : null;
  const displayScholarCount =
    scholarCount && scholarCount > 0 ? `${scholarCount}+` : null;
  const displayStudentStat = studentStat?.trim() || null;

  const STATS = [
    displayStudentStat
      ? { value: displayStudentStat, label: studentLabel || "Students" }
      : null,
    displayCourseCount ? { value: displayCourseCount, label: "Courses" } : null,
    displayScholarCount
      ? { value: displayScholarCount, label: "Scholars" }
      : null,
  ].filter(Boolean) as { value: string; label: string }[];

  const titleLines = title ? title.split("\n") : DEFAULT_LINES;
  const imageAlt =
    heroImageAlt ?? `${siteName} — Shia Islamic education and community`;

  return (
    <section className="relative min-h-hero w-full overflow-hidden bg-white dark:bg-slate-950 md:min-h-hero-lg">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-50 dark:opacity-20" />
      <div className="pointer-events-none absolute -left-24 top-1/2 size-hero-glow -translate-y-1/2 rounded-full bg-hero-glow" />

      {heroImage && (
        <div className="pointer-events-none absolute inset-0 select-none md:inset-auto md:top-0 md:right-0 md:h-full md:w-hero-image">
          <Image
            src={heroImage}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            priority
            fetchPriority="high"
            className="object-cover object-left-top"
          />
          <div className="absolute inset-0 bg-linear-to-r from-white via-white/90 to-white/20 dark:from-slate-950 dark:via-slate-950/90 dark:to-slate-950/20 md:via-white/60 md:to-white/0 md:dark:via-slate-950/60 md:dark:to-slate-950/0" />
          <div className="absolute inset-0 bg-linear-to-t from-white/15 to-white/0 dark:from-slate-950/15 dark:to-slate-950/0" />
        </div>
      )}

      <div className="container-page relative z-10 flex min-h-hero flex-col justify-center py-10 md:min-h-hero-lg md:px-14 md:py-hero-pad">
        <div className="w-full max-w-hero-copy">
          {enrollingBadge && (
            <div className="badge-enrolling">
              <span className="size-1.5 shrink-0 motion-safe:animate-pulse rounded-full bg-brand-500" />
              <span className="text-2xs font-semibold tracking-wide text-gray-600 dark:text-slate-300">
                {enrollingBadge}
              </span>
            </div>
          )}

          <p className="text-eyebrow mb-4 text-gray-500 dark:text-slate-400">
            {resolvedSubtitle}
          </p>

          <h1 className="text-hero mb-4 font-bold">
            {titleLines.map((line, i) => (
              <span
                key={i}
                className={
                  i === titleLines.length - 1
                    ? "block text-brand-700 dark:text-brand-400"
                    : "block text-slate-900 dark:text-white"
                }
              >
                {line}
              </span>
            ))}
          </h1>

          <p className="text-body-muted mb-7 max-w-hero-lead">
            {resolvedDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link href={cta1Link} className="btn-primary group">
              {cta1Label}
              <ArrowRight
                size={14}
                strokeWidth={2.5}
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
            <Link href={cta2Link} className="btn-secondary">
              {cta2Label}
            </Link>
          </div>

          {STATS.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-gray-100 dark:border-slate-800 pt-7 motion-safe:animate-fade-up motion-safe:animate-delay-300 sm:gap-6">
              {STATS.map(({ value, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-brand-100 dark:border-brand-900/50 bg-brand-50 dark:bg-brand-900/40 sm:size-9">
                    <StatIcon label={label} />
                  </div>
                  <div>
                    <p className="text-base sm:text-lg-plus font-bold leading-none tracking-tight text-slate-900 dark:text-white">
                      {value}
                    </p>
                    <p className="text-caption mt-0.5">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
