"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Award, Users } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";
import type { LeadershipGroup } from "@/types/portfolio";

const GROUP_LABELS: Record<LeadershipGroup, { en: string; bn: string }> = {
  leadership: { en: "Executive & Club Leadership", bn: "নির্বাহী ও ক্লাব নেতৃত্ব" },
  volunteering: { en: "Volunteering & International Chapters", bn: "স্বেচ্ছাসেবা ও আন্তর্জাতিক অধ্যায়" },
  mentoring: { en: "Teaching & Peer Mentoring", bn: "শিক্ষাদান ও মেন্টরিং" },
  scicomm: { en: "Science Communication", bn: "বিজ্ঞান যোগাযোগ" },
  school: { en: "School & College Governance (MGSC)", bn: "স্কুল ও কলেজ নেতৃত্ব (MGSC)" },
};

export default function LeadershipPage() {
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
          {pick(UI_COPY.sections.leadershipTitle, lang)}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Progressive leadership, peer mentoring, alumni governance, and volunteering across the University of Asia Pacific, IWA YWP Bangladesh, Ex-Glorians, and Morning Glory School & College.
        </p>

        <div className="relative mt-10 space-y-5 border-l-2 border-[var(--border-strong)] pl-6 sm:pl-8">
          {portfolioData.leadership.map((item) => (
            <article
              key={item.id}
              className="relative rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-5"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--bg-canvas)] bg-[var(--accent-navy)] sm:-left-[41px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-grid)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-navy)]">
                  {item.group === "school" ? <Award className="h-3 w-3" /> : <Users className="h-3 w-3" />}
                  {pick(GROUP_LABELS[item.group], lang)}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {pick(item.period, lang)}
                </span>
              </div>

              <h2 className="mt-2.5 font-serif text-xl font-semibold text-[var(--text-primary)]">
                {pick(item.role, lang)}
              </h2>
              <p className="text-sm font-medium text-[var(--accent-steel)]">
                {pick(item.organization, lang)}
              </p>
              {item.detail && (
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pick(item.detail, lang)}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
