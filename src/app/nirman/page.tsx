"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink, Layers, Play } from "lucide-react";
import { YouTubeIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

export default function NirmanPage() {
  const { lang } = useApp();

  const pillars = [
    {
      icon: BookOpen,
      title: { en: "Clear Bangla Scripts", bn: "সহজ ও স্পষ্ট বাংলা স্ক্রিপ্ট" },
      desc: {
        en: "Translating civil engineering and science concepts from dense English textbooks into clear, engaging Bangla narration.",
        bn: "ইংরেজি পাঠ্যবইয়ের জটিল পুরকৌশল ও বিজ্ঞানের ধারণাগুলোকে সহজ ও প্রাণবন্ত বাংলায় উপস্থাপন।",
      },
    },
    {
      icon: Layers,
      title: { en: "Motion & Visual Storytelling", bn: "ভিজ্যুয়াল ও মোশন ব্যাখ্যা" },
      desc: {
        en: "Structured visual pacing, diagram-driven explanations, and clean technical typography built for mobile and desktop learners.",
        bn: "ডায়াগ্রাম-ভিত্তিক ব্যাখ্যা ও পরিষ্কার কারিগরি ভিজ্যুয়াল দিয়ে প্রতিটি ধারণা সহজভাবে তুলে ধরা।",
      },
    },
    {
      icon: Play,
      title: { en: "Timed SRT Subtitles", bn: "সুনির্দিষ্ট SRT সাবটাইটেল" },
      desc: {
        en: "Carefully synchronized subtitles ensuring accessibility and crisp comprehension across all devices.",
        bn: "সকল ডিভাইসে সহজে বোঝার জন্য সময়-সামঞ্জস্যপূর্ণ সাবটাইটেল ও স্পষ্ট অডিও।",
      },
    },
  ];

  return (
    <div className="min-h-[70vh] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-navy)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
            <YouTubeIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
            <span>{portfolioData.profile.youtube.handle}</span>
          </div>
          <div className="mt-4 mb-2">
            <a href={portfolioData.profile.youtube.url} target="_blank" rel="noopener noreferrer" className="inline-flex flex-col items-center rounded-2xl border border-[var(--border-strong)] bg-white p-4 shadow-sm hover:border-[#F05820]">
              <img src="/images/nirman-logo.png" alt="নির্মাণ লোগো" className="h-28 w-auto object-contain" />
              <span className="mt-1.5 font-mono text-[11px] font-semibold text-[#F05820]">YouTube @nirman-edu ↗</span>
            </a>
          </div>
          <h1 className="mt-3 font-[var(--font-bn)] text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            {portfolioData.profile.youtube.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base font-medium text-[var(--accent-navy)]">
            {pick(portfolioData.profile.youtube.tagline, lang)}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {pick(portfolioData.profile.youtube.description, lang)}
          </p>
          <div className="mt-6">
            <a
              href={portfolioData.profile.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{pick(UI_COPY.sections.nirmanWatch, lang)}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-navy)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-serif text-lg font-semibold text-[var(--text-primary)]">
                  {pick(pillar.title, lang)}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {pick(pillar.desc, lang)}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            Featured episode embeds coming soon
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Watch the latest Bangla engineering explainers directly on YouTube at{" "}
            <a
              href={portfolioData.profile.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[var(--accent-navy)]"
            >
              youtube.com/@nirman-edu
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
