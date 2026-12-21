"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  Mail,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import type { CertCategory, CertificateItem } from "@/types/portfolio";
import { getDrivePreviewUrl, portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

interface CertificateListProps {
  items: CertificateItem[];
  showFilters?: boolean;
}

const CATEGORIES: CertCategory[] = ["Academic", "Engineering", "Leadership", "Scouting", "Sports"];

const CATEGORY_BADGE_STYLES: Record<CertCategory, string> = {
  Academic: "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-200",
  Engineering: "border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200",
  Leadership: "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200",
  Scouting: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
  Sports: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
};

export function CertificateList({ items, showFilters = false }: CertificateListProps) {
  const { lang } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null);
  const [activeCat, setActiveCat] = useState<CertCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [previewItem, setPreviewItem] = useState<CertificateItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((cert) => {
      if (activeCat !== "All" && cert.category !== activeCat) return false;
      if (!q) return true;
      return (
        cert.title.en.toLowerCase().includes(q) ||
        cert.title.bn.toLowerCase().includes(q) ||
        cert.issuer.en.toLowerCase().includes(q) ||
        (cert.credentialId ?? "").toLowerCase().includes(q)
      );
    });
  }, [items, activeCat, query]);

  const previewUrl = previewItem ? getDrivePreviewUrl(previewItem.driveUrl) : null;

  return (
    <div>
      {showFilters && (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveCat("All")}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeCat === "All"
                  ? "border-[var(--accent-navy)] bg-[var(--accent-navy)] text-white dark:text-slate-950"
                  : "border-[var(--border-grid)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-steel)]"
              }`}
            >
              {pick(UI_COPY.certs.all, lang)} ({items.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = items.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeCat === cat
                      ? "border-[var(--accent-navy)] bg-[var(--accent-navy)] text-white dark:text-slate-950"
                      : "border-[var(--border-grid)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-steel)]"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pick(UI_COPY.certs.searchPlaceholder, lang)}
              className="w-full rounded-full border border-[var(--border-grid)] bg-[var(--bg-surface)] py-1.5 pl-9 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-steel)] focus:outline-none"
            />
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
          {pick(UI_COPY.certs.noMatches, lang)}
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-grid)] overflow-hidden rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)]">
          {filtered.map((cert) => {
            const isOpen = expandedId === cert.id;
            const requestMailto = `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent(
              `Request for Official PDF: ${cert.title.en}`
            )}&body=${encodeURIComponent(
              `Hello Sams,

Could you please share the official PDF copy of "${cert.title.en}" (${cert.date})?

Thank you.`
            )}`;

            return (
              <div key={cert.id} className="transition-colors hover:bg-[var(--bg-elevated)]/40">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : cert.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5"
                  aria-expanded={isOpen}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${CATEGORY_BADGE_STYLES[cert.category]}`}>
                        {cert.category}
                      </span>
                      {cert.verifyUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <ShieldCheck className="h-3 w-3" />
                          Verified
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">{cert.date}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
                      {pick(cert.title, lang)}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {cert.credentialId && (
                      <span className="hidden rounded border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] sm:inline-block">
                        {cert.credentialId}
                      </span>
                    )}
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-[var(--border-grid)] bg-[var(--bg-canvas)]/70 px-4 py-4 sm:px-5">
                    <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <dt className="font-mono uppercase tracking-wider text-[10px] text-[var(--text-muted)]">
                          {pick(UI_COPY.certs.issuer, lang)}
                        </dt>
                        <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                          {pick(cert.issuer, lang)}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono uppercase tracking-wider text-[10px] text-[var(--text-muted)]">
                          {pick(UI_COPY.certs.date, lang)}
                        </dt>
                        <dd className="mt-0.5 font-medium text-[var(--text-primary)]">{cert.date}</dd>
                      </div>
                      {cert.credentialId && (
                        <div>
                          <dt className="font-mono uppercase tracking-wider text-[10px] text-[var(--text-muted)]">
                            {pick(UI_COPY.certs.credentialId, lang)}
                          </dt>
                          <dd className="mt-0.5 font-mono font-medium text-[var(--text-primary)]">
                            {cert.credentialId}
                          </dd>
                        </div>
                      )}
                      {cert.signatory && (
                        <div className="sm:col-span-2 lg:col-span-3">
                          <dt className="font-mono uppercase tracking-wider text-[10px] text-[var(--text-muted)]">
                            {pick(UI_COPY.certs.signatory, lang)}
                          </dt>
                          <dd className="mt-0.5 text-[var(--text-secondary)]">{cert.signatory}</dd>
                        </div>
                      )}
                      {cert.detail && (
                        <div className="sm:col-span-2 lg:col-span-3">
                          <dd className="mt-0.5 text-[var(--text-secondary)]">{cert.detail}</dd>
                        </div>
                      )}
                    </dl>

                    {cert.previewImage && (
                      <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-grid)] bg-[var(--bg-surface)]">
                        <img
                          src={cert.previewImage}
                          alt={pick(cert.title, lang)}
                          className="max-h-72 w-full object-contain"
                        />
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {cert.driveUrl ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setPreviewItem(cert)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-navy)] px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-slate-950"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>{pick(UI_COPY.certs.previewBtn, lang)}</span>
                          </button>
                          <a
                            href={cert.driveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-steel)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{pick(UI_COPY.certs.openDriveBtn, lang)}</span>
                          </a>
                        </>
                      ) : (
                        <span className="rounded-full border border-dashed border-[var(--border-strong)] px-3 py-1 text-[11px] text-[var(--text-muted)]">
                          {pick(UI_COPY.certs.previewPending, lang)}
                        </span>
                      )}

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>{pick(UI_COPY.certs.verifyBtn, lang)}</span>
                        </a>
                      )}

                      <a
                        href={requestMailto}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-grid)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-steel)] hover:text-[var(--text-primary)]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{pick(UI_COPY.certs.requestPdf, lang)}</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal for Drive PDF/Image Preview */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-grid)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <h4 className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {pick(previewItem.title, lang)}
                </h4>
                <p className="truncate text-xs text-[var(--text-muted)]">
                  {pick(previewItem.issuer, lang)} · {previewItem.date}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {previewItem.driveUrl && (
                  <a
                    href={previewItem.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-navy)] px-3 py-1 text-xs font-semibold text-white dark:text-slate-950"
                  >
                    <span>Drive</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-grid)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  aria-label="Close preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="relative flex-1 bg-slate-900">
              {previewUrl ? (
                <iframe
                  src={previewUrl}
                  title={pick(previewItem.title, lang)}
                  className="h-full w-full border-0"
                  allow="autoplay"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-300">
                  {pick(UI_COPY.certs.previewPending, lang)}
                </div>
              )}
            </div>
            <div className="border-t border-[var(--border-grid)] bg-[var(--bg-canvas)] px-4 py-2 text-[11px] text-[var(--text-muted)]">
              {pick(UI_COPY.certs.driveNote, lang)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
