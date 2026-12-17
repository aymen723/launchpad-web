"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, { normalizeLanguage } from "@/i18n/config";

const STORAGE_KEY = "insight-pro-lang";

function applyDocumentLocale(lang: string) {
  const normalized = normalizeLanguage(lang);
  document.documentElement.lang = normalized;
  document.documentElement.dir = normalized === "ar" ? "rtl" : "ltr";
}

export default function I18nProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Detect saved preference first, then browser international preferences
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const browserLocales = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];

    let target = "en";
    if (saved) {
      target = normalizeLanguage(saved);
    } else {
      for (const locale of browserLocales) {
        const base = locale?.toLowerCase().split("-")[0];
        if (base === "fr" || base === "ar" || base === "en") {
          target = base;
          break;
        }
      }
    }

    if (i18n.language !== target) {
      void i18n.changeLanguage(target);
    }
    applyDocumentLocale(target);

    const handleLanguageChanged = (lng: string) => {
      const normalized = normalizeLanguage(lng);
      applyDocumentLocale(normalized);
      window.localStorage.setItem(STORAGE_KEY, normalized);
    };

    i18n.on("languageChanged", handleLanguageChanged);
    return () => {
      i18n.off("languageChanged", handleLanguageChanged);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
