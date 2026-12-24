"use client";

import React from "react";
import { Printer, Check } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";
import type { CvPresetId, CvTopicId } from "@/types/portfolio";

const PRESETS: Array<{
  id: CvPresetId;
  title: { en: string; bn: string };
  meta: { en: string; bn: string };
}> = [
  {
    id: "academic",
    title: { en: "International Master's / Fellowship", bn: "আন্তর্জাতিক মাস্টার্স / স্কলারশিপ" },
    meta: { en: "2-page · Education & Research first", bn: "২-পেজ · শিক্ষা ও গবেষণা অগ্রাধিকার" },
  },
  {
    id: "structural",
    title: { en: "Structural / Design Engineering", bn: "স্ট্রাকচারাল / ডিজাইন ইঞ্জিনিয়ারিং" },
    meta: { en: "1-page · LearnLab, CAD & Concrete", bn: "১-পেজ · ইন্টার্নশিপ, CAD ও কংক্রিট" },
  },
  {
    id: "geotech",
    title: { en: "Geotechnical / Site Engineering", bn: "জিওটেকনিক্যাল / সাইট ইঞ্জিনিয়ারিং" },
    meta: { en: "1-page · Water, Geotech & Surveying", bn: "১-পেজ · পানি, জিওটেক ও সার্ভেয়িং" },
  },
  {
    id: "general",
    title: { en: "Internship / General Profile", bn: "ইন্টার্নশিপ / সাধারণ প্রোফাইল" },
    meta: { en: "1–2 page · Full balanced snapshot", bn: "১–২ পেজ · সমন্বিত পূর্ণাঙ্গ প্রোফাইল" },
  },
];

const TOPIC_OPTIONS: Array<{ id: CvTopicId; label: { en: string; bn: string } }> = [
  { id: "research_3dpc", label: { en: "Research & 3DPC", bn: "গবেষণা ও 3DPC" } },
  { id: "mix_design", label: { en: "Concrete Mix Design", bn: "কংক্রিট মিক্স ডিজাইন" } },
  { id: "surveying_geotech", label: { en: "Surveying & Geotech", bn: "সার্ভেয়িং ও জিওটেক" } },
  { id: "cad_docs", label: { en: "CAD, Revit & LaTeX", bn: "CAD, Revit ও LaTeX" } },
  { id: "competitions", label: { en: "Competitions & Awards", bn: "প্রতিযোগিতা ও পুরস্কার" } },
  { id: "leadership", label: { en: "Leadership & Clubs", bn: "নেতৃত্ব ও ক্লাব" } },
  { id: "scicomm", label: { en: "নির্মাণ / SciComm", bn: "নির্মাণ / বিজ্ঞান যোগাযোগ" } },
  { id: "sports", label: { en: "Sports Achievements", bn: "ক্রীড়া অর্জন" } },
];

export function SmartCvControls({ compact = false }: { compact?: boolean }) {
  const {
    lang,
    cvPreset,
    selectPresetWithDefaults,
    cvTopics,
    toggleCvTopic,
    cvLang,
    setCvLang,
  } = useApp();

  return (
    <div className={compact ? "space-y-4" : "space-y-5"}>
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {pick(UI_COPY.cv.step1, lang)}
        </div>
        <div className={`grid gap-2 ${compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}>
          {PRESETS.map((preset) => {
            const active = cvPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => selectPresetWithDefaults(preset.id)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  active
                    ? "border-[var(--accent-navy)] bg-[var(--accent-navy)]/8 ring-1 ring-[var(--accent-navy)]"
                    : "border-[var(--border-grid)] bg-[var(--bg-surface)] hover:border-[var(--accent-steel)]"
                }`}
              >
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  {pick(preset.title, lang)}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {pick(preset.meta, lang)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {pick(UI_COPY.cv.step2, lang)}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TOPIC_OPTIONS.map((topic) => {
            const checked = cvTopics.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => toggleCvTopic(topic.id)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  checked
                    ? "border-[var(--accent-navy)] bg-[var(--accent-navy)] text-white dark:text-slate-950"
                    : "border-[var(--border-grid)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-steel)]"
                }`}
              >
                {checked && <Check className="h-3 w-3" />}
                <span>{pick(topic.label, lang)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-grid)] pt-3">
        <span className="text-xs font-semibold text-[var(--text-secondary)]">
          {pick(UI_COPY.cv.exportLang, lang)}
        </span>
        <div className="flex items-center rounded-full border border-[var(--border-grid)] bg-[var(--bg-canvas)] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setCvLang("en")}
            className={`rounded-full px-3 py-1 ${
              cvLang === "en"
                ? "bg-[var(--accent-navy)] text-white dark:text-slate-950"
                : "text-[var(--text-secondary)]"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setCvLang("bn")}
            className={`rounded-full px-3 py-1 ${
              cvLang === "bn"
                ? "bg-[var(--accent-navy)] text-white dark:text-slate-950"
                : "text-[var(--text-secondary)]"
            }`}
          >
            বাংলা
          </button>
        </div>
      </div>
    </div>
  );
}

export function SmartCvPreview() {
  const { cvPreset, cvTopics, cvLang, lang } = useApp();

  const matchesTopics = (tags: string[]) =>
    cvTopics.length === 0 || tags.length === 0 || tags.some((t) => cvTopics.includes(t as CvTopicId));

  const education = [...portfolioData.education].sort(
    (a, b) => a.priority[cvPreset] - b.priority[cvPreset]
  );

  const projects = portfolioData.projects
    .filter((p) => p.status === "completed" || p.status === "active")
    .filter((p) => matchesTopics(p.tags))
    .sort((a, b) => a.priority[cvPreset] - b.priority[cvPreset])
    .slice(0, cvPreset === "academic" ? 4 : 3);

  const leadership = portfolioData.leadership
    .filter((l) => l.group !== "school" || cvPreset === "general")
    .filter((l) => matchesTopics(l.tags))
    .sort((a, b) => a.priority[cvPreset] - b.priority[cvPreset])
    .slice(0, cvPreset === "academic" ? 6 : 4);

  const certs = portfolioData.certificates
    .filter((c) => matchesTopics(c.tags))
    .sort((a, b) => a.priority[cvPreset] - b.priority[cvPreset])
    .slice(0, cvPreset === "academic" ? 10 : 7);

  const contactItems = [
    portfolioData.profile.email,
    cvPreset === "academic" ? null : portfolioData.profile.whatsapp,
    pick(portfolioData.profile.location, cvLang),
    portfolioData.profile.linkedinUrl ? "linkedin.com/in/sams-mohammad-shimul-6197a5312" : null,
    cvPreset === "general" && portfolioData.profile.youtube.handle
      ? `YouTube: ${portfolioData.profile.youtube.name} (${portfolioData.profile.youtube.handle})`
      : null,
  ].filter(Boolean);

  const isExperienceFirst = cvPreset === "structural" || cvPreset === "geotech";

  const labels = {
    education: cvLang === "bn" ? "শিক্ষাগত যোগ্যতা" : "EDUCATION",
    research: cvLang === "bn" ? "গবেষণার আগ্রহ" : "RESEARCH INTERESTS",
    experience: cvLang === "bn" ? "অভিজ্ঞতা" : "EXPERIENCE",
    projects: cvLang === "bn" ? "উল্লেখযোগ্য প্রজেক্ট ও গবেষণা" : "SELECTED PROJECTS & LAB WORK",
    skills: cvLang === "bn" ? "কারিগরি দক্ষতা ও সফটওয়্যার" : "TECHNICAL SKILLS & TOOLS",
    leadership: cvLang === "bn" ? "নেতৃত্ব ও স্বেচ্ছাসেবা" : "LEADERSHIP & VOLUNTEERING",
    certs: cvLang === "bn" ? "সম্মাননা, প্রতিযোগিতা ও সার্টিফিকেট" : "SELECTED HONOURS, AWARDS & CERTIFICATIONS",
  };

  const educationBlock = (
    <section className="cv-section mt-5">
      <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-bold tracking-widest text-[#14284b]">
        {labels.education}
      </h2>
      <div className="mt-2.5 space-y-2.5">
        {education.map((edu) => (
          <div key={edu.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <strong className="text-[13px] text-slate-900">{pick(edu.degree, cvLang)}</strong>
              <span className="font-mono text-[11px] text-slate-600">{pick(edu.period, cvLang)}</span>
            </div>
            <div className="text-[12px] text-slate-700">
              {pick(edu.institution, cvLang)} · {pick(edu.score, cvLang)}
            </div>
            {edu.details && edu.details.length > 0 && (
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-slate-600">
                {edu.details.map((d, i) => (
                  <li key={i}>{pick(d, cvLang)}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  const experienceBlock = (
    <section className="cv-section mt-5">
      <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-bold tracking-widest text-[#14284b]">
        {labels.experience}
      </h2>
      <div className="mt-2.5 space-y-3">
        {portfolioData.experience.map((exp) => (
          <div key={exp.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <strong className="text-[13px] text-slate-900">
                {pick(exp.role, cvLang)} — {pick(exp.organization, cvLang)}
              </strong>
              <span className="font-mono text-[11px] text-slate-600">{pick(exp.period, cvLang)}</span>
            </div>
            {exp.credentialId && (
              <div className="font-mono text-[10.5px] text-slate-500">
                Certificate SL: {exp.credentialId} · {exp.signatory}
              </div>
            )}
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11.5px] text-slate-700">
              {exp.bullets.map((b, i) => (
                <li key={i}>{pick(b, cvLang)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div>
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)] px-4 py-3">
        <p className="max-w-lg text-xs text-[var(--text-secondary)]">
          {pick(UI_COPY.cv.printHint, lang)}
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--accent-navy)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-slate-950"
        >
          <Printer className="h-4 w-4" />
          <span>{pick(UI_COPY.cv.printBtn, lang)}</span>
        </button>
      </div>

      {/* Strictly light, print-safe A4 paper sheet */}
      <article
        lang={cvLang}
        className="cv-print-sheet mx-auto max-w-[794px] rounded-xl border border-slate-200 bg-white p-7 text-slate-900 shadow-lg sm:p-10"
        style={{ fontFamily: cvLang === "bn" ? "var(--font-bn), sans-serif" : "var(--font-sans), sans-serif" }}
      >
        <header className="border-b-2 border-[#14284b] pb-3.5">
          <h1
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[26px]"
            style={{ fontFamily: cvLang === "bn" ? "var(--font-bn), sans-serif" : "var(--font-serif), Georgia, serif" }}
          >
            {pick(portfolioData.profile.name, cvLang)}
          </h1>
          <p className="mt-1 text-xs font-medium text-[#14284b]">
            {pick(portfolioData.profile.headline, cvLang)}
          </p>
          <p className="mt-1.5 font-mono text-[10.5px] text-slate-600">
            {contactItems.join("  |  ")}
          </p>
        </header>

        {isExperienceFirst ? (
          <>
            {experienceBlock}
            {educationBlock}
          </>
        ) : (
          <>
            {educationBlock}
            {cvTopics.includes("research_3dpc") && (
              <section className="cv-section mt-5">
                <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-bold tracking-widest text-[#14284b]">
                  {labels.research}
                </h2>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 text-[11.5px] text-slate-700 sm:grid-cols-2">
                  {portfolioData.researchInterests.map((ri) => (
                    <li key={ri.id} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b6ea5]" />
                      <span>{pick(ri.title, cvLang)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {experienceBlock}
          </>
        )}

        {projects.length > 0 && (
          <section className="cv-section mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-bold tracking-widest text-[#14284b]">
              {labels.projects}
            </h2>
            <div className="mt-2.5 space-y-2">
              {projects.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-[12px] text-slate-900">{pick(p.title, cvLang)}</strong>
                    {p.period && (
                      <span className="font-mono text-[10.5px] text-slate-600">
                        {pick(p.period, cvLang)}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] leading-snug text-slate-700">
                    {pick(p.summary, cvLang)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="cv-section mt-5">
          <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-bold tracking-widest text-[#14284b]">
            {labels.skills}
          </h2>
          <div className="mt-2 space-y-1 text-[11px] text-slate-700">
            <p>
              <strong className="text-slate-900">Engineering:</strong>{" "}
              {portfolioData.skills.engineering.map((s) => pick(s, cvLang)).join(" · ")}
            </p>
            <p>
              <strong className="text-slate-900">Software & Tools:</strong>{" "}
              {portfolioData.skills.software.join(" · ")}
            </p>
            <p>
              <strong className="text-slate-900">Communication & Docs:</strong>{" "}
              {portfolioData.skills.communication.map((s) => pick(s, cvLang)).join(" · ")}
            </p>
          </div>
        </section>

        {leadership.length > 0 && (
          <section className="cv-section mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-bold tracking-widest text-[#14284b]">
              {labels.leadership}
            </h2>
            <ul className="mt-2 space-y-1.5 text-[11px] text-slate-700">
              {leadership.map((l) => (
                <li key={l.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <strong className="text-slate-900">{pick(l.role, cvLang)}</strong> —{" "}
                    {pick(l.organization, cvLang)}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {pick(l.period, cvLang)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {certs.length > 0 && (
          <section className="cv-section mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-bold tracking-widest text-[#14284b]">
              {labels.certs}
            </h2>
            <ul className="mt-2 space-y-1 text-[11px] text-slate-700">
              {certs.map((c) => (
                <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <strong className="text-slate-900">{pick(c.title, cvLang)}</strong>
                    {" — "}
                    {pick(c.issuer, cvLang)}
                    {c.credentialId ? ` (${c.credentialId})` : ""}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">{c.date}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
