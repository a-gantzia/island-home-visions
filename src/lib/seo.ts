export type Language = "el" | "en";

export const SITE = "https://katoikia.com.gr";
export const pageMeta = {
  el: {
    path: "/",
    locale: "el_GR",
    title: "Πολιτικοί μηχανικοί & αρχιτέκτονες στη Λέρο | Κατοικιά",
    description:
      "Γραφείο πολιτικού μηχανικού και αρχιτεκτονικών μελετών στο Λακκί της Λέρου από το 1995. Μελέτες, άδειες δόμησης, επίβλεψη και κατασκευή, ανακαινίσεις, τακτοποιήσεις αυθαιρέτων, ενεργειακά πιστοποιητικά και εκτιμήσεις ακινήτων.",
  },
  en: {
    path: "/en/",
    locale: "en_GB",
    title: "Katoikia | Civil Engineers & Architects on Leros, Greece",
    description:
      "Civil engineering and architecture office in Lakki, Leros, run by Dionysis Gantzias since 1995. Design, building permits, supervision and construction, renovations, legalisations, energy certificates and property valuations.",
  },
} as const;

// Title, description, sharing tags and the links that tell search engines the two pages are translations.
export function pageHead(language: Language) {
  const m = pageMeta[language];
  const image = `${SITE}/og-cover.jpg`;
  return {
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Katoikia" },
      { property: "og:title", content: m.title },
      { property: "og:description", content: m.description },
      { property: "og:url", content: `${SITE}${m.path}` },
      { property: "og:locale", content: m.locale },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: `${SITE}${m.path}` },
      { rel: "alternate", hrefLang: "el", href: `${SITE}/` },
      { rel: "alternate", hrefLang: "en", href: `${SITE}/en/` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}/` },
    ],
  };
}
