import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { en } from "./locales/en";
import { es } from "./locales/es";
import { resolveInitialLocale } from "./localeRoutes";

const BIG_O = /O\((?:[^()]|\([^()]*\))*\)|log n/g;

/** Non-breaking spaces inside every O(…) and log n, so a line never ends in the middle of one. */
function keepBigOTogether<T>(resource: T): T {
  return JSON.parse(
    JSON.stringify(resource).replace(BIG_O, (cost) => cost.replaceAll(" ", "\u00a0")),
  ) as T;
}

void i18n.use(initReactI18next).init({
  resources: {
    en: keepBigOTogether(en),
    es: keepBigOTogether(es),
  },
  lng: resolveInitialLocale(),
  fallbackLng: "en",
  defaultNS: "common",
  ns: [
    "common",
    "catalog",
    "pages",
    "explanations",
    "algorithms",
    "structures",
    "bigO",
    "seo",
  ],
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (language) => {
  if (typeof document !== "undefined") {
    document.documentElement.lang = language;
  }
});

if (typeof document !== "undefined") {
  document.documentElement.lang = i18n.language;
}

export default i18n;

export function getAlgorithmT() {
  return i18n.getFixedT(i18n.language, "algorithms");
}
