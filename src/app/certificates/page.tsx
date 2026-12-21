"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CertificateList } from "@/components/CertificateList";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

export default function CertificatesPage() {
  const { lang } = useApp();

  return (
    <div className="blueprint-bg min-h-[70vh] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-navy)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <h1 className="mt-4 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
          {pick(UI_COPY.sections.certsTitle, lang)}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          All {portfolioData.certificates.length} tracked credentials, awards, seminars, scouting camps, and sports recognitions—ordered with university engineering and academic honours first. Click any row to expand details, open the preview, verify externally where available, or request an official PDF.
        </p>

        <div className="mt-8">
          <CertificateList items={portfolioData.certificates} showFilters />
        </div>
      </div>
    </div>
  );
}
