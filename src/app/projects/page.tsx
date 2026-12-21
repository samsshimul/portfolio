"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";
import type { ProjectCategory, ProjectStatus } from "@/types/portfolio";

const STATUS_BADGES: Record<ProjectStatus, string> = {
  active: "border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200",
  completed: "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200",
  proposed: "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200",
  draft: "border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]",
};

export default function ProjectsPage() {
  const { lang } = useApp();
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");

  const filterButtons: Array<{ id: ProjectCategory | "all"; label: string }> = [
    { id: "all", label: pick(UI_COPY.projects.all, lang) },
    { id: "materials", label: pick(UI_COPY.projects.materials, lang) },
    { id: "structural", label: pick(UI_COPY.projects.structural, lang) },
    { id: "geotech_surveying", label: pick(UI_COPY.projects.geotech_surveying, lang) },
    { id: "digital", label: pick(UI_COPY.projects.digital, lang) },
  ];

  const items = portfolioData.projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  const statusLabel = (status: ProjectStatus) => {
    if (status === "active") return pick(UI_COPY.projects.statusActive, lang);
    if (status === "completed") return pick(UI_COPY.projects.statusCompleted, lang);
    if (status === "proposed") return pick(UI_COPY.projects.statusProposed, lang);
    return pick(UI_COPY.projects.statusDraft, lang);
  };

  return (
    <div className="blueprint-bg min-h-[70vh] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-navy)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <h1 className="mt-4 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
          {pick(UI_COPY.nav.projects, lang)}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Completed lab experiments, ongoing study tracks, clearly labeled concept proposals (not yet published), and a reserved slot for upcoming undergraduate thesis work.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                filter === btn.id
                  ? "border-[var(--accent-navy)] bg-[var(--accent-navy)] text-white dark:text-slate-950"
                  : "border-[var(--border-grid)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-steel)]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((proj) => (
            <article
              key={proj.id}
              className={`flex flex-col justify-between rounded-2xl border bg-[var(--bg-surface)] p-6 ${
                proj.status === "draft"
                  ? "border-dashed border-[var(--border-strong)] opacity-90"
                  : "border-[var(--border-grid)]"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${STATUS_BADGES[proj.status]}`}>
                    {statusLabel(proj.status)}
                  </span>
                  {proj.period && (
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {pick(proj.period, lang)}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-serif text-xl font-semibold text-[var(--text-primary)]">
                  {pick(proj.title, lang)}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pick(proj.summary, lang)}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--border-grid)] pt-4">
                {proj.metrics && (
                  <p className="font-mono text-xs font-medium text-[var(--accent-steel)]">
                    {pick(proj.metrics, lang)}
                  </p>
                )}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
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
          ))}
        </div>
      </div>
    </div>
  );
}
