"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  Compass,
  ExternalLink,
  FlaskConical,
  FolderOpen,
  GraduationCap,
  Layers,
  Play,
  Users,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { CertificateList } from "@/components/CertificateList";
import { ContactSection } from "@/components/ContactSection";
import { YouTubeIcon } from "@/components/BrandIcons";
import { getDriveThumbnailUrl, portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

export default function HomePage() {
  const { lang } = useApp();

  const featuredProjects = portfolioData.projects.filter((p) => p.featured).slice(0, 3);
  const featuredCerts = portfolioData.certificates.filter((c) => c.featured).slice(0, 6);
  const topLeadership = portfolioData.leadership.slice(0, 4);

  const researchIcons = [FlaskConical, Layers, Compass, Award];

  return (
    <>
      <HeroSection />

      {/* About & Education */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-[var(--border-grid)] bg-[var(--bg-surface)]/80 py-16 backdrop-blur-[3px] sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
            {pick(UI_COPY.sections.aboutEyebrow, lang)}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            {pick(UI_COPY.sections.aboutTitle, lang)}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Bio & Experience */}
            <div className="space-y-6 lg:col-span-5">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {pick(portfolioData.profile.aboutExtended, lang)}
              </p>

              {portfolioData.experience.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/85 p-5"
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{pick(UI_COPY.sections.experienceTitle, lang)}</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                    {pick(exp.role, lang)} — {pick(exp.organization, lang)}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {pick(exp.period, lang)} · {pick(exp.location, lang)}
                  </p>
                  {exp.credentialId && (
                    <p className="mt-1 font-mono text-[11px] text-[var(--accent-navy)]">
                      Certificate SL: {exp.credentialId}
                    </p>
                  )}
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-steel)]" />
                        <span>{pick(b, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/85 p-5">
                <h3 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
                  {pick(UI_COPY.sections.skillsTitle, lang)}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {portfolioData.skills.software.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Education Timeline */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <GraduationCap className="h-4 w-4 text-[var(--accent-steel)]" />
                  <span>{pick(UI_COPY.sections.educationTitle, lang)}</span>
                </div>
                <Link
                  href="/academics"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-navy)] hover:text-[var(--accent-steel)]"
                >
                  <span>{pick(UI_COPY.sections.viewCgpaDetails, lang)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="space-y-4">
                {portfolioData.education.map((edu, index) => (
                  <div
                    key={edu.id}
                    className={`rounded-xl border p-5 ${
                      index === 0
                        ? "border-[var(--accent-steel)]/55 bg-[var(--bg-canvas)]/85"
                        : "border-[var(--border-grid)] bg-[var(--bg-canvas)]/70"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                        {pick(edu.degree, lang)}
                      </h3>
                      <span className="font-mono text-xs font-medium text-[var(--accent-steel)]">
                        {pick(edu.period, lang)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {pick(edu.institution, lang)}
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold text-[var(--accent-navy)]">
                      {pick(edu.score, lang)}
                    </p>

                    {edu.details && (
                      <ul className="mt-3 space-y-1 text-xs text-[var(--text-secondary)]">
                        {edu.details.map((d, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-steel)]" />
                            <span>{pick(d, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {index === 0 && (
                      <div className="mt-4 border-t border-[var(--border-grid)] pt-3.5">
                        <Link
                          href="/academics"
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-navy)] transition-colors hover:border-[var(--accent-steel)]"
                        >
                          <BarChart3 className="h-3.5 w-3.5 text-[var(--accent-steel)]" />
                          <span>{pick(UI_COPY.sections.viewCgpaDetails, lang)}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Focus (Transparent over live dynamic canvas) */}
      <section id="research" className="scroll-mt-20 border-b border-[var(--border-grid)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
            {pick(UI_COPY.sections.researchEyebrow, lang)}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            {pick(UI_COPY.sections.researchTitle, lang)}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {portfolioData.researchInterests.map((ri, idx) => {
              const Icon = researchIcons[idx % researchIcons.length];
              return (
                <div
                  key={ri.id}
                  className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)]/85 p-6 backdrop-blur-sm transition-colors hover:border-[var(--accent-steel)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-grid)] bg-[var(--bg-elevated)] text-[var(--accent-navy)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[var(--text-primary)]">
                    {pick(ri.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pick(ri.description, lang)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        id="projects"
        className="scroll-mt-20 border-b border-[var(--border-grid)] bg-[var(--bg-surface)]/80 py-16 backdrop-blur-[3px] sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
                {pick(UI_COPY.sections.projectsEyebrow, lang)}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {pick(UI_COPY.sections.projectsTitle, lang)}
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-steel)]"
            >
              <span>{pick(UI_COPY.sections.viewAllProjects, lang)}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {featuredProjects.map((proj) => {
              const coverPhoto = proj.photos?.[0];
              const thumb = coverPhoto ? getDriveThumbnailUrl(coverPhoto.url, 600) : null;
              return (
                <article
                  key={proj.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/85 transition-colors hover:border-[var(--accent-steel)]"
                >
                  <div>
                    {thumb && (
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-grid)] bg-[var(--bg-elevated)]">
                        <img
                          src={thumb}
                          alt={pick(proj.title, lang)}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-navy)]">
                          {proj.courseCode ?? pick(UI_COPY.projects.statusCompleted, lang)}
                        </span>
                        {proj.semester && (
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">
                            {pick(proj.semester, lang)}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-[var(--text-primary)]">
                        {pick(proj.title, lang)}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {pick(proj.summary, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[var(--border-grid)] px-5 py-3.5">
                    {proj.metrics && (
                      <p className="font-mono text-[11px] font-medium text-[var(--accent-steel)]">
                        {pick(proj.metrics, lang)}
                      </p>
                    )}
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <Link
                        href="/projects"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-navy)] hover:text-[var(--accent-steel)]"
                      >
                        <span>Details & Photos</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                      {proj.driveFolderUrl && (
                        <a
                          href={proj.driveFolderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-navy)]"
                        >
                          <FolderOpen className="h-3 w-3" />
                          <span>Drive</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top 6 Clickable Certificates */}
      <section id="certificates" className="scroll-mt-20 border-b border-[var(--border-grid)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
                {pick(UI_COPY.sections.certsEyebrow, lang)}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {pick(UI_COPY.sections.certsTitle, lang)}
              </h2>
            </div>
            <Link
              href="/certificates"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-steel)]"
            >
              <span>{pick(UI_COPY.sections.viewAllCerts, lang)}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8">
            <CertificateList items={featuredCerts} />
          </div>
        </div>
      </section>

      {/* Leadership Snapshot */}
      <section
        id="leadership"
        className="scroll-mt-20 border-b border-[var(--border-grid)] bg-[var(--bg-surface)]/80 py-16 backdrop-blur-[3px] sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
                {pick(UI_COPY.sections.leadershipEyebrow, lang)}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {pick(UI_COPY.sections.leadershipTitle, lang)}
              </h2>
            </div>
            <Link
              href="/leadership"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-navy)] hover:text-[var(--accent-steel)]"
            >
              <span>{pick(UI_COPY.sections.viewFullTimeline, lang)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {topLeadership.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)]/85 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-steel)]">
                      <Users className="h-3.5 w-3.5" />
                      <span>{pick(item.period, lang)}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                      {pick(item.role, lang)}
                    </h3>
                    <p className="text-xs font-medium text-[var(--accent-navy)]">
                      {pick(item.organization, lang)}
                    </p>
                  </div>
                </div>
                {item.detail && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {pick(item.detail, lang)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* নির্মাণ Spotlight */}
      <section className="border-b border-[var(--border-grid)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 p-6 backdrop-blur-sm sm:p-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
                <YouTubeIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                <span>{pick(UI_COPY.sections.nirmanEyebrow, lang)}</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {portfolioData.profile.youtube.name}{" "}
                <span className="font-mono text-base font-normal text-[var(--text-muted)]">
                  {portfolioData.profile.youtube.handle}
                </span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {pick(portfolioData.profile.youtube.description, lang)}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={portfolioData.profile.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{pick(UI_COPY.sections.nirmanWatch, lang)}</span>
                </a>
                <Link
                  href="/nirman"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-steel)]"
                >
                  <span>{pick(UI_COPY.sections.nirmanCta, lang)}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="flex justify-center md:col-span-4 md:justify-end">
              <a
                href={portfolioData.profile.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full max-w-[260px] flex-col items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#F05820]"
              >
                <img
                  src="/images/nirman-logo.png"
                  alt="নির্মাণ — Bangla Engineering Explainers"
                  className="h-32 w-auto object-contain"
                />
                <span className="mt-2 font-mono text-[11px] font-semibold text-[#F05820] group-hover:underline">
                  Open YouTube Channel ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
