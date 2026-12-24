"use client";

import React from "react";
import Link from "next/link";
import { LinkedInIcon, GitHubIcon, YouTubeIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

export function Footer() {
  const { lang } = useApp();

  return (
    <footer className="no-print border-t border-[var(--border-grid)] bg-[var(--bg-surface)]/85 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-[var(--accent-navy)]">
              <img src="/images/profile-avatar.webp" alt={pick(portfolioData.profile.name, lang)} className="h-8 w-8 rounded-full border border-[var(--accent-steel)] object-cover object-center shrink-0" />
              <span className="font-serif text-base font-semibold text-[var(--text-primary)]">
                {pick(portfolioData.profile.name, lang)}
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
              {pick(portfolioData.profile.headline, lang)}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
              {pick(portfolioData.profile.location, lang)} · Last updated {portfolioData.meta.lastUpdated}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--text-secondary)]">
            <Link href="/academics" className="hover:text-[var(--text-primary)]">
              {pick(UI_COPY.nav.academics, lang)}
            </Link>
            <Link href="/projects" className="hover:text-[var(--text-primary)]">
              {pick(UI_COPY.nav.projects, lang)}
            </Link>
            <Link href="/certificates" className="hover:text-[var(--text-primary)]">
              {pick(UI_COPY.nav.certificates, lang)}
            </Link>
            <Link href="/leadership" className="hover:text-[var(--text-primary)]">
              {pick(UI_COPY.nav.leadership, lang)}
            </Link>
            <Link href="/nirman" className="hover:text-[var(--text-primary)]">
              {pick(UI_COPY.nav.nirman, lang)}
            </Link>
            <Link href="/cv" className="hover:text-[var(--text-primary)]">
              CV Builder
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {portfolioData.profile.linkedinUrl && (
              <a
                href={portfolioData.profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-grid)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-steel)] hover:text-[var(--accent-navy)]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}
            {portfolioData.profile.githubUrl && (
              <a
                href={portfolioData.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-grid)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-steel)] hover:text-[var(--accent-navy)]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            )}
            <a
              href={portfolioData.profile.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube নির্মাণ"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-grid)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-steel)] hover:text-[var(--accent-navy)]"
            >
              <YouTubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
