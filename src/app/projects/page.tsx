"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  X,
} from "lucide-react";
import { getDrivePreviewUrl, getDriveThumbnailUrl, portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";
import type { ProjectCategory, ProjectMediaItem, ProjectStatus } from "@/types/portfolio";

const STATUS_BADGES: Record<ProjectStatus, string> = {
  active: "border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200",
  completed: "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200",
};

interface LightboxState {
  projectTitle: string;
  items: ProjectMediaItem[];
  index: number;
}

function PhotoThumb({
  photo,
  onClick,
}: {
  photo: ProjectMediaItem;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const thumbUrl = getDriveThumbnailUrl(photo.url, 600);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)] text-left transition-all hover:border-[var(--accent-steel)] hover:shadow-md"
    >
      {thumbUrl && !failed ? (
        <img
          src={thumbUrl}
          alt={photo.label}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center text-[var(--text-muted)]">
          <ImageIcon className="h-5 w-5 text-[var(--accent-steel)]" />
          <span className="line-clamp-2 text-[10px] font-medium">{photo.label}</span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent px-2.5 pb-2 pt-6">
        <p className="line-clamp-1 text-[10.5px] font-medium text-white">{photo.label}</p>
      </div>
    </button>
  );
}

export default function ProjectsPage() {
  const { lang } = useApp();
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const filterButtons: Array<{ id: ProjectCategory | "all"; label: string; count: number }> = [
    { id: "all", label: pick(UI_COPY.projects.all, lang), count: portfolioData.projects.length },
    {
      id: "structural_materials",
      label: pick(UI_COPY.projects.structural_materials, lang),
      count: portfolioData.projects.filter((p) => p.category === "structural_materials").length,
    },
    {
      id: "water_env",
      label: pick(UI_COPY.projects.water_env, lang),
      count: portfolioData.projects.filter((p) => p.category === "water_env").length,
    },
    {
      id: "surveying_digital",
      label: pick(UI_COPY.projects.surveying_digital, lang),
      count: portfolioData.projects.filter((p) => p.category === "surveying_digital").length,
    },
  ];

  const items = portfolioData.projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  const activeMedia = lightbox ? lightbox.items[lightbox.index] : null;
  const activePreviewUrl = activeMedia ? getDrivePreviewUrl(activeMedia.url) : null;

  return (
    <div className="min-h-[75vh] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-navy)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
              {pick(UI_COPY.nav.projects, lang)}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              10 completed Civil Engineering coursework, laboratory, fieldwork, drafting, and design projects across 5 semesters at UAP (Spring 2024 – Spring 2026), plus ongoing 3D Printed Concrete research—complete with project photos, reports, slides, and Google Drive archives.
            </p>
          </div>

          <a
            href={portfolioData.meta.projectArchiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[var(--accent-navy)] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-slate-950 md:self-auto"
          >
            <FolderOpen className="h-4 w-4" />
            <span>{pick(UI_COPY.projects.openFullArchive, lang)}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Filter pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                filter === btn.id
                  ? "border-[var(--accent-navy)] bg-[var(--accent-navy)] text-white dark:text-slate-950"
                  : "border-[var(--border-grid)] bg-[var(--bg-surface)]/85 text-[var(--text-secondary)] hover:border-[var(--accent-steel)]"
              }`}
            >
              {btn.label} ({btn.count})
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="mt-8 space-y-6">
          {items.map((proj) => {
            const photos = proj.photos ?? [];
            const files = proj.files ?? [];
            return (
              <article
                key={proj.id}
                className="rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)]/85 p-5 shadow-sm backdrop-blur-sm transition-colors hover:border-[var(--accent-steel)] sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${STATUS_BADGES[proj.status]}`}
                    >
                      {proj.status === "active"
                        ? pick(UI_COPY.projects.statusActive, lang)
                        : pick(UI_COPY.projects.statusCompleted, lang)}
                    </span>
                    {proj.courseCode && (
                      <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-navy)]">
                        {proj.courseCode}
                      </span>
                    )}
                    {proj.semester && (
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {pick(proj.semester, lang)}
                      </span>
                    )}
                  </div>

                  {proj.driveFolderUrl && (
                    <a
                      href={proj.driveFolderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-steel)] hover:text-[var(--accent-navy)]"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[var(--accent-steel)]" />
                      <span>{pick(UI_COPY.projects.openFolder, lang)}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <h2 className="mt-3 font-serif text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                  {pick(proj.title, lang)}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pick(proj.summary, lang)}
                </p>

                {proj.highlights && proj.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {proj.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-steel)]" />
                        <span>{pick(h, lang)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Project Photo Gallery */}
                {photos.length > 0 && (
                  <div className="mt-5">
                    <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <ImageIcon className="h-3.5 w-3.5 text-[var(--accent-steel)]" />
                      <span>
                        {pick(UI_COPY.projects.photosLabel, lang)} ({photos.length})
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                      {photos.map((photo, idx) => (
                        <PhotoThumb
                          key={photo.url}
                          photo={photo}
                          onClick={() =>
                            setLightbox({
                              projectTitle: pick(proj.title, lang),
                              items: photos,
                              index: idx,
                            })
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Reports, Slides & Detailing Files */}
                {files.length > 0 && (
                  <div className="mt-5 border-t border-[var(--border-grid)] pt-4">
                    <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {pick(UI_COPY.projects.filesLabel, lang)}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {files.map((file, idx) => (
                        <button
                          key={file.url}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              projectTitle: pick(proj.title, lang),
                              items: files,
                              index: idx,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-steel)] hover:text-[var(--accent-navy)]"
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--accent-steel)]" />
                          <span>{file.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Metrics & Tools */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-grid)] pt-4">
                  {proj.metrics && (
                    <p className="font-mono text-xs font-medium text-[var(--accent-steel)]">
                      {pick(proj.metrics, lang)}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Photos & Documents */}
      {lightbox && activeMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setLightbox(null)}
        >
          <div
            className="flex h-[84vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-grid)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <h4 className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {activeMedia.label}
                </h4>
                <p className="truncate text-xs text-[var(--text-muted)]">
                  {lightbox.projectTitle}
                  {lightbox.items.length > 1
                    ? ` · ${lightbox.index + 1} / ${lightbox.items.length}`
                    : ""}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {lightbox.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          ...lightbox,
                          index:
                            (lightbox.index - 1 + lightbox.items.length) %
                            lightbox.items.length,
                        })
                      }
                      aria-label="Previous item"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-grid)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          ...lightbox,
                          index: (lightbox.index + 1) % lightbox.items.length,
                        })
                      }
                      aria-label="Next item"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-grid)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <a
                  href={activeMedia.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-navy)] px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950"
                >
                  <span>Drive</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-grid)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-slate-900">
              {activePreviewUrl ? (
                <iframe
                  src={activePreviewUrl}
                  title={activeMedia.label}
                  className="h-full w-full border-0"
                  allow="autoplay"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-300">
                  Preview unavailable. Open in Google Drive above.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
