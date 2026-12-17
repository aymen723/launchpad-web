import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { en } from "./locales/en";
import { fr } from "./locales/fr";
import { ar } from "./locales/ar";

export const SUPPORTED_LANGUAGES = ["en", "fr", "ar"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export function normalizeLanguage(raw?: string | null): SupportedLanguage {
  if (!raw) return "en";
  const base = raw.toLowerCase().split("-")[0];
  if (base === "fr") return "fr";
  if (base === "ar") return "ar";
  return "en";
}

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        fr: { translation: fr },
        ar: { translation: ar },
      },
      // Initialize deterministically on SSR as "en" to prevent hydration mismatch;
      // I18nProvider activates browser/international detection on mount.
      lng: "en",
      fallbackLng: "en",
      supportedLngs: [...SUPPORTED_LANGUAGES],
      nonExplicitSupportedLngs: true,
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ["localStorage", "navigator", "htmlTag"],
        caches: ["localStorage"],
        lookupLocalStorage: "insight-pro-lang",
      },
    });
}

export default i18n;
