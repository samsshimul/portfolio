"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SmartCvControls, SmartCvPreview } from "@/components/SmartCvBuilder";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

export default function CvPage() {
  const { lang } = useApp();

  return (
    <div className="blueprint-bg min-h-[75vh] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="no-print mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-navy)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <h1 className="mt-4 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            {pick(UI_COPY.cv.modalTitle, lang)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            {pick(UI_COPY.cv.modalSubtitle, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="no-print rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <SmartCvControls />
          </aside>

          <div className="lg:col-span-8">
            <SmartCvPreview />
          </div>
        </div>
      </div>
    </div>
  );
}
