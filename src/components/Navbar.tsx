"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { TrussMonogram } from "@/components/BrandIcons";
import { useApp } from "@/components/providers";
import { portfolioData } from "@/lib/data";
import { UI_COPY, pick } from "@/data/translations";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, setCvModalOpen } = useApp();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { href: pathname === "/" ? "#about" : "/#about", label: pick(UI_COPY.nav.about, lang) },
    { href: pathname === "/" ? "#research" : "/#research", label: pick(UI_COPY.nav.research, lang) },
    { href: "/projects", label: pick(UI_COPY.nav.projects, lang), active: pathname === "/projects" },
    { href: "/leadership", label: pick(UI_COPY.nav.leadership, lang), active: pathname === "/leadership" },
    { href: "/nirman", label: pick(UI_COPY.nav.nirman, lang), active: pathname === "/nirman" },
    { href: "/certificates", label: pick(UI_COPY.nav.certificates, lang), active: pathname === "/certificates" },
    { href: pathname === "/" ? "#contact" : "/#contact", label: pick(UI_COPY.nav.contact, lang) },
  ];

  const cycleTheme = () => {
    if (theme === "system") setTheme("light");
    else if (theme === "light") setTheme("dark");
    else setTheme("system");
  };

  const themeIcon = !mounted ? (
    <Monitor className="w-4 h-4" />
  ) : theme === "dark" ? (
    <Moon className="w-4 h-4" />
  ) : theme === "light" ? (
    <Sun className="w-4 h-4" />
  ) : (
    <Monitor className="w-4 h-4" />
  );

  const themeTitle = !mounted
    ? "Theme"
    : theme === "dark"
    ? "Dark mode (click for System)"
    : theme === "light"
    ? "Light mode (click for Dark)"
    : "Auto system theme (click for Light)";

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border-grid)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-[var(--accent-navy)] transition-opacity hover:opacity-80"
        >
          <TrussMonogram className="h-7 w-7" />
          <span className="font-serif text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
            {pick(portfolioData.profile.name, lang)}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                item.active
                  ? "text-[var(--accent-navy)] underline decoration-[var(--accent-steel)] decoration-2 underline-offset-8"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex shrink-0 items-center gap-2">
          {/* EN | BN toggle */}
          <div
            className="hidden items-center rounded-full border border-[var(--border-grid)] bg-[var(--bg-surface)] p-0.5 text-xs font-semibold sm:flex"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "en"
                  ? "bg-[var(--accent-navy)] text-white dark:text-slate-950"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`rounded-full px-2.5 py-1 font-[var(--font-bn)] transition-colors ${
                lang === "bn"
                  ? "bg-[var(--accent-navy)] text-white dark:text-slate-950"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              BN
            </button>
          </div>

          {/* Theme toggle (Auto -> Light -> Dark) */}
          <button
            type="button"
            onClick={cycleTheme}
            title={themeTitle}
            aria-label={themeTitle}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-grid)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-steel)] hover:text-[var(--text-primary)]"
          >
            {themeIcon}
          </button>

          <button
            type="button"
            onClick={() => setCvModalOpen(true)}
            className="hidden rounded-full bg-[var(--accent-navy)] px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-slate-950 sm:inline-flex"
          >
            CV
          </button>

          <Link
            href={pathname === "/" ? "#contact" : "/#contact"}
            className="hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-steel)] xl:inline-flex"
          >
            {pick(UI_COPY.nav.getInTouch, lang)}
          </Link>

          {/* Mobile drawer toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-grid)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-grid)] bg-[var(--bg-surface)] px-4 pb-5 pt-4 lg:hidden">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center rounded-full border border-[var(--border-grid)] bg-[var(--bg-canvas)] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-3 py-1.5 ${
                  lang === "en"
                    ? "bg-[var(--accent-navy)] text-white dark:text-slate-950"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`rounded-full px-3 py-1.5 ${
                  lang === "bn"
                    ? "bg-[var(--accent-navy)] text-white dark:text-slate-950"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                বাংলা
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setCvModalOpen(true);
              }}
              className="rounded-full bg-[var(--accent-navy)] px-4 py-1.5 text-xs font-semibold text-white dark:text-slate-950"
            >
              {pick(UI_COPY.hero.downloadCv, lang)}
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
