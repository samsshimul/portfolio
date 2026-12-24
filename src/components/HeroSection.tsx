"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

export function HeroSection() {
  const { lang, setCvModalOpen } = useApp();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 450));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const completedProjectsCount = portfolioData.projects.filter(
    (p) => p.status === "completed"
  ).length;

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-grid)]">
      {/* Right-edge topographic & finite-element mesh layer */}
      <svg
        viewBox="0 0 600 560"
        fill="none"
        aria-hidden="true"
        className="parallax-layer pointer-events-none absolute -right-16 top-0 hidden h-full w-[520px] text-[var(--accent-steel)] opacity-25 dark:opacity-30 md:block"
        style={{ transform: `translateY(${scrollY * 0.08}px)` }}
      >
        <path d="M120 40 C240 20, 380 80, 520 30 S620 140, 580 260" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
        <path d="M100 95 C230 65, 360 130, 500 85 S610 190, 560 320" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        <path d="M80 155 C220 120, 340 190, 480 140 S590 250, 530 390" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
        <path d="M140 230 C270 200, 390 270, 540 220" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
        <g stroke="currentColor" strokeWidth="0.8" opacity="0.7">
          <path d="M260 60L380 120L320 210Z" />
          <path d="M380 120L490 95L460 220L320 210Z" />
          <path d="M490 95L560 190L460 220Z" />
          <path d="M320 210L460 220L410 340L270 310Z" />
          <path d="M460 220L560 190L540 325L410 340Z" />
          <path d="M270 310L410 340L350 450Z" />
          <path d="M410 340L540 325L495 455L350 450Z" />
          <path d="M380 120L460 220M320 210L410 340M460 220L540 325M410 340L495 455" strokeDasharray="3 3" opacity="0.7" />
        </g>
        {[
          [260, 60], [380, 120], [490, 95], [560, 190], [320, 210],
          [460, 220], [270, 310], [410, 340], [540, 325], [350, 450], [495, 455],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.4" fill="currentColor" opacity="0.85" />
        ))}
      </svg>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-end gap-10 px-4 pt-12 sm:px-6 md:grid-cols-12 md:pt-16 lg:gap-8">
        <div className="pb-6 md:col-span-7 md:pb-14">
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 px-3.5 py-1 font-mono text-xs font-medium text-[var(--accent-navy)] shadow-sm backdrop-blur-sm transition-colors hover:border-[var(--accent-steel)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-steel)]" />
            <span>{pick(portfolioData.profile.badge, lang)}</span>
          </Link>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {pick(portfolioData.profile.name, lang)}
          </h1>

          <p className="mt-4 text-base font-medium leading-relaxed text-[var(--accent-navy)] sm:text-lg">
            {pick(portfolioData.profile.headline, lang)}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {pick(portfolioData.profile.bio, lang)}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#research"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-navy)] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:opacity-95 dark:text-slate-950"
            >
              <span>{pick(UI_COPY.hero.viewResearch, lang)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setCvModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--accent-steel)] hover:text-[var(--accent-navy)]"
            >
              <Download className="h-4 w-4" />
              <span>{pick(UI_COPY.hero.downloadCv, lang)}</span>
            </button>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-navy)]"
            >
              <span>{pick(UI_COPY.sections.viewAllProjects, lang)}</span>
            </Link>
          </div>

          <p className="mt-8 border-t border-[var(--border-grid)] pt-4 font-mono text-[11px] tracking-wide text-[var(--text-muted)] sm:text-xs">
            {pick(UI_COPY.hero.focusStrip, lang)}
          </p>
        </div>

        <div className="relative mx-auto flex w-full max-w-[400px] items-end justify-center md:col-span-5 md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute bottom-6 h-[290px] w-[290px] rounded-full bg-[var(--backdrop-disc)]/85 ring-1 ring-[var(--border-strong)] backdrop-blur-[2px] sm:h-[340px] sm:w-[340px] lg:h-[368px] lg:w-[368px]"
          />

          <svg
            viewBox="0 0 360 320"
            fill="none"
            aria-hidden="true"
            className="parallax-layer pointer-events-none absolute bottom-12 w-[320px] text-[var(--accent-steel)] opacity-55 sm:w-[370px] lg:w-[400px]"
            style={{ transform: `translateY(${-scrollY * 0.06}px)` }}
          >
            <path
              d="M16 250 L96 150 L180 78 L264 150 L344 250 M16 250 H344 M96 150 V250 M180 78 V250 M264 150 V250 M96 150 L180 250 L264 150 M16 250 L96 150 M264 150 L344 250"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M40 280 H320"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="4 4"
            />
            <text x="180" y="64" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace" opacity="0.8">
              EL +12.40m · TRUSS GRID
            </text>
          </svg>

          <div className="relative z-10 w-[290px] sm:w-[340px] lg:w-[365px]">
            <img
              src="/images/hero-portrait.webp"
              alt={pick(portfolioData.profile.name, lang)}
              width={864}
              height={1152}
              className="hero-portrait-mask block h-auto w-full object-contain object-bottom drop-shadow-[0_12px_28px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_14px_30px_rgba(2,6,23,0.55)]"
            />
          </div>
        </div>
      </div>

      {/* Compact clickable metric strip */}
      <div className="border-t border-[var(--border-grid)] bg-[var(--bg-surface)]/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-[var(--border-grid)] px-4 sm:px-6 md:grid-cols-4">
          <Link
            href="/academics"
            className="group px-3 py-4 transition-colors hover:bg-[var(--bg-elevated)]/60 sm:px-5"
          >
            <div className="font-mono text-xl font-semibold text-[var(--accent-navy)] group-hover:text-[var(--accent-steel)] sm:text-2xl">
              {portfolioData.meta.cgpa}
            </div>
            <div className="mt-0.5 text-xs text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
              {pick(UI_COPY.hero.quickStats.cgpa, lang)}
            </div>
          </Link>

          <Link
            href="/academics"
            className="group px-3 py-4 transition-colors hover:bg-[var(--bg-elevated)]/60 sm:px-5"
          >
            <div className="font-mono text-xl font-semibold text-[var(--accent-navy)] sm:text-2xl">
              {portfolioData.meta.totalCreditsEarned.toFixed(1)}
            </div>
            <div className="mt-0.5 text-xs text-[var(--text-muted)]">
              {pick(UI_COPY.hero.quickStats.credits, lang)}
            </div>
          </Link>

          <Link
            href="/projects"
            className="group px-3 py-4 transition-colors hover:bg-[var(--bg-elevated)]/60 sm:px-5"
          >
            <div className="font-mono text-xl font-semibold text-[var(--accent-navy)] group-hover:text-[var(--accent-steel)] sm:text-2xl">
              {completedProjectsCount}
            </div>
            <div className="mt-0.5 text-xs text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
              {pick(UI_COPY.hero.quickStats.projects, lang)}
            </div>
          </Link>

          <div className="px-3 py-4 sm:px-5">
            <div className="font-mono text-xl font-semibold text-[var(--accent-navy)] sm:text-2xl">
              {portfolioData.meta.expectedGraduation}
            </div>
            <div className="mt-0.5 text-xs text-[var(--text-muted)]">
              {pick(UI_COPY.hero.quickStats.grad, lang)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
