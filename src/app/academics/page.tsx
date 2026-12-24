"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Award, BarChart3, GraduationCap } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

export default function AcademicsPage() {
  const { lang } = useApp();
  const semesters = portfolioData.semesterResults;
  const priorEducation = portfolioData.education.slice(1);

  return (
    <div className="min-h-[75vh] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-navy)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
          {pick(UI_COPY.academics.eyebrow, lang)}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
          {pick(UI_COPY.academics.title, lang)}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          {pick(UI_COPY.academics.subtitle, lang)}
        </p>

        {/* Top KPI Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-[var(--accent-steel)]/50 bg-[var(--bg-surface)]/85 p-5 backdrop-blur-sm">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-steel)]">
              {pick(UI_COPY.academics.overallCgpa, lang)}
            </div>
            <div className="mt-2 font-mono text-3xl font-bold text-[var(--accent-navy)]">
              {portfolioData.meta.cgpa}
              <span className="text-sm font-normal text-[var(--text-muted)]"> / 4.00</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)]/85 p-5 backdrop-blur-sm">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {pick(UI_COPY.academics.creditsEarned, lang)}
            </div>
            <div className="mt-2 font-mono text-3xl font-bold text-[var(--text-primary)]">
              {portfolioData.meta.totalCreditsEarned.toFixed(2)}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)]/85 p-5 backdrop-blur-sm">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {pick(UI_COPY.academics.semestersCompleted, lang)}
            </div>
            <div className="mt-2 font-mono text-3xl font-bold text-[var(--text-primary)]">
              {portfolioData.meta.semestersCompleted}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)]/85 p-5 backdrop-blur-sm">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {pick(UI_COPY.academics.latestSgpa, lang)}
            </div>
            <div className="mt-2 font-mono text-3xl font-bold text-[var(--text-primary)]">
              {portfolioData.meta.latestSgpa}
            </div>
          </div>
        </div>

        {/* Visual Semester Progression Bars */}
        <section className="mt-8 rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)]/85 p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[var(--accent-steel)]" />
              <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                {pick(UI_COPY.academics.tableTitle, lang)}
              </h2>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              BSc Civil Eng · {portfolioData.meta.batch}
            </span>
          </div>

          {/* Visual bars */}
          <div className="mt-6 space-y-4">
            {semesters.map((sem) => {
              const sgpaNum = parseFloat(sem.sgpa);
              const pct = Math.min(100, Math.max(0, (sgpaNum / 4.0) * 100));
              return (
                <div key={sem.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {pick(sem.semester, lang)}
                      </span>
                      <span className="rounded border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                        Year {sem.yearTerm}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {sem.creditsEarned.toFixed(2)} cr
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono">
                      <span className="text-[var(--text-secondary)]">
                        SGPA <strong className="text-[var(--text-primary)]">{sem.sgpa}</strong>
                      </span>
                      <span className="rounded-full bg-[var(--accent-navy)]/10 px-2.5 py-0.5 font-semibold text-[var(--accent-navy)]">
                        CGPA {sem.cgpa}
                      </span>
                    </div>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--accent-steel)] to-[var(--accent-navy)] transition-all"
                      style={{ width: `${pct.toFixed(1)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Clean Summary Table */}
          <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--border-grid)]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border-grid)] bg-[var(--bg-elevated)]/70 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-4 py-3">{pick(UI_COPY.academics.colSemester, lang)}</th>
                  <th className="px-4 py-3">{pick(UI_COPY.academics.colTerm, lang)}</th>
                  <th className="px-4 py-3 text-right">{pick(UI_COPY.academics.colCredits, lang)}</th>
                  <th className="px-4 py-3 text-right">{pick(UI_COPY.academics.colCumCredits, lang)}</th>
                  <th className="px-4 py-3 text-right">{pick(UI_COPY.academics.colSgpa, lang)}</th>
                  <th className="px-4 py-3 text-right">{pick(UI_COPY.academics.colCgpa, lang)}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-grid)] bg-[var(--bg-surface)]/70">
                {semesters.map((sem) => (
                  <tr key={sem.id} className="hover:bg-[var(--bg-elevated)]/40">
                    <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">
                      {pick(sem.semester, lang)}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[var(--text-muted)]">
                      {sem.yearTerm}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[var(--text-secondary)]">
                      {sem.creditsEarned.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[var(--text-secondary)]">
                      {sem.cumulativeCredits.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-[var(--text-primary)]">
                      {sem.sgpa}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-[var(--accent-navy)]">
                      {sem.cgpa}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        
        {/* 3x Vice Chancellor's Honour List Ceremony Gallery */}
        <section className="mt-8 rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)]/85 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-steel)]">
            <Award className="h-4 w-4" />
            <span>Vice Chancellor&apos;s Honour List Ceremonies</span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {(portfolioData as unknown as { vcCeremonyPhotos?: Array<{ id: string; title: { en: string; bn: string }; image: string; driveUrl: string }> }).vcCeremonyPhotos?.map((photo) => (
              <a
                key={photo.id}
                href={photo.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-xl border border-[var(--border-grid)] bg-[var(--bg-canvas)] transition-colors hover:border-[var(--accent-steel)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.image}
                    alt={pick(photo.title, lang)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 text-xs font-medium text-[var(--text-primary)]">
                  {pick(photo.title, lang)}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Prior Education */}
        <section className="mt-8">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <GraduationCap className="h-4 w-4 text-[var(--accent-steel)]" />
            <span>{pick(UI_COPY.academics.priorEducation, lang)}</span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {priorEducation.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)]/85 p-5 backdrop-blur-sm"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                    {pick(edu.degree, lang)}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-steel)]">
                    {pick(edu.period, lang)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {pick(edu.institution, lang)}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-navy)]">
                  <Award className="h-3.5 w-3.5" />
                  <span>{pick(edu.score, lang)}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
