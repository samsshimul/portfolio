"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/lib/data";
import { useApp } from "@/components/providers";
import { UI_COPY, pick } from "@/data/translations";

export function ContactSection() {
  const { lang } = useApp();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (web3Key) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            name,
            email,
            subject: subject || `Portfolio message from ${name}`,
            message,
          }),
        });
        if (res.ok) {
          setStatus("sent");
          setName("");
          setEmail("");
          setSubject("");
          setMessage("");
          return;
        }
      } catch {
        // fall through to mailto fallback
      }
    }

    const mailtoUrl = `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent(
      subject || `Portfolio inquiry from ${name}`
    )}&body=${encodeURIComponent(`Name: ${name}
Email: ${email}

${message}`)}`;
    window.location.href = mailtoUrl;
    setStatus("mailto");
  };

  const whatsappDigits = portfolioData.profile.whatsapp.replace(/[^\d]/g, "");

  return (
    <section id="contact" className="scroll-mt-20 border-t border-[var(--border-grid)] bg-[var(--bg-surface)]/80 backdrop-blur-[3px] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-steel)]">
          {pick(UI_COPY.sections.contactEyebrow, lang)}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          {pick(UI_COPY.sections.contactTitle, lang)}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct channels */}
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-navy)]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </div>
                  <a
                    href={`mailto:${portfolioData.profile.email}`}
                    className="block truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-steel)]"
                  >
                    {portfolioData.profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-grid)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-steel)] hover:text-[var(--text-primary)]"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? pick(UI_COPY.contact.copied, lang) : pick(UI_COPY.contact.copyEmail, lang)}</span>
              </button>
            </div>

            {portfolioData.profile.linkedinUrl && (
              <a
                href={portfolioData.profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-steel)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-navy)]">
                  <LinkedInIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    LinkedIn
                  </div>
                  <div className="truncate text-sm font-semibold text-[var(--text-primary)]">
                    in/sams-mohammad-shimul-6197a5312
                  </div>
                </div>
              </a>
            )}

            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-steel)]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-navy)]">
                <WhatsAppIcon className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  WhatsApp
                </div>
                <div className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {portfolioData.profile.whatsapp}
                </div>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-navy)]">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  {pick(portfolioData.profile.location, lang)}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-[var(--border-grid)] bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                  {pick(UI_COPY.contact.formName, lang)}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-steel)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                  {pick(UI_COPY.contact.formEmail, lang)}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-steel)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                {pick(UI_COPY.contact.formSubject, lang)}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-steel)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                {pick(UI_COPY.contact.formMessage, lang)}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-grid)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-steel)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-navy)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60 dark:text-slate-950"
              >
                <Send className="h-4 w-4" />
                <span>{pick(UI_COPY.contact.formSend, lang)}</span>
              </button>

              {status === "sent" && (
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {pick(UI_COPY.contact.formSent, lang)}
                </p>
              )}
              {status === "mailto" && (
                <p className="max-w-sm text-xs text-[var(--text-secondary)]">
                  {pick(UI_COPY.contact.formMailtoNotice, lang)}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
