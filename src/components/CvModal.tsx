"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { useApp } from "@/components/providers";
import { SmartCvControls } from "@/components/SmartCvBuilder";
import { UI_COPY, pick } from "@/data/translations";

export function CvModal() {
  const router = useRouter();
  const { cvModalOpen, setCvModalOpen, lang } = useApp();

  if (!cvModalOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={() => setCvModalOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {pick(UI_COPY.cv.modalTitle, lang)}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {pick(UI_COPY.cv.modalSubtitle, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCvModalOpen(false)}
            aria-label="Close modal"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-grid)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <SmartCvControls compact />

        <div className="mt-5 flex items-center justify-end gap-2 border-t border-[var(--border-grid)] pt-4">
          <button
            type="button"
            onClick={() => setCvModalOpen(false)}
            className="rounded-full border border-[var(--border-grid)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              setCvModalOpen(false);
              router.push("/cv");
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-navy)] px-5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-slate-950"
          >
            <span>{pick(UI_COPY.cv.previewBtn, lang)}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
