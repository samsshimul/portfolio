"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ThemeProvider } from "next-themes";
import type { CvPresetId, CvTopicId, Lang } from "@/types/portfolio";

export const PRESET_DEFAULT_TOPICS: Record<CvPresetId, CvTopicId[]> = {
  academic: ["research_3dpc", "mix_design", "cad_docs", "leadership", "scicomm"],
  structural: ["mix_design", "cad_docs", "competitions", "research_3dpc"],
  geotech: ["surveying_geotech", "mix_design", "leadership", "cad_docs"],
  general: [
    "research_3dpc",
    "mix_design",
    "surveying_geotech",
    "cad_docs",
    "competitions",
    "leadership",
    "scicomm",
    "sports",
  ],
};

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  cvModalOpen: boolean;
  setCvModalOpen: (v: boolean) => void;
  cvPreset: CvPresetId;
  setCvPreset: (p: CvPresetId) => void;
  cvTopics: CvTopicId[];
  setCvTopics: (t: CvTopicId[]) => void;
  toggleCvTopic: (t: CvTopicId) => void;
  cvLang: Lang;
  setCvLang: (l: Lang) => void;
  selectPresetWithDefaults: (p: CvPresetId) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [cvPreset, setCvPreset] = useState<CvPresetId>("academic");
  const [cvTopics, setCvTopics] = useState<CvTopicId[]>(PRESET_DEFAULT_TOPICS.academic);
  const [cvLang, setCvLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("portfolio_lang");
      if (saved === "en" || saved === "bn") {
        setLangState(saved);
        setCvLang(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("portfolio_lang", next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "bn" : "en");

  const selectPresetWithDefaults = (p: CvPresetId) => {
    setCvPreset(p);
    setCvTopics(PRESET_DEFAULT_TOPICS[p]);
  };

  const toggleCvTopic = (topic: CvTopicId) => {
    setCvTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AppContext.Provider
        value={{
          lang,
          setLang,
          toggleLang,
          cvModalOpen,
          setCvModalOpen,
          cvPreset,
          setCvPreset,
          cvTopics,
          setCvTopics,
          toggleCvTopic,
          cvLang,
          setCvLang,
          selectPresetWithDefaults,
        }}
      >
        {children}
      </AppContext.Provider>
    </ThemeProvider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within Providers");
  return ctx;
}
