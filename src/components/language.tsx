"use client";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";

type Language = "id" | "en";
const LanguageContext = createContext<{ lang: Language; change: (value: Language) => void }>({
  lang: "id",
  change: () => {},
});
const key = "indicara.lang";

// Animate translated copy in place without remounting the page or interrupting Indi.
const copyGroups = [
  ".mast .links, .mast .outline-btn span, main nav a, .pitch .signal",
  ".pitch h1, .bio h2, #syena-title ~ p:first-of-type, .card h3",
  ".pitch .lead, .bio .lead, #syena-title ~ p:not(:first-of-type), .card p, .card ul",
  ".pitch .actions, .space .ask, .bio ul, .bio .actions, #syena-title ~ a, .catalogue .section-head, .filters",
];

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("id");
  const switched = useRef(false);

  useLayoutEffect(() => {
    if (!switched.current) return;
    switched.current = false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) return;

    const animations: Animation[] = [];
    const offset = lang === "en" ? -14 : 14;
    copyGroups.forEach((selector, index) => {
      document.querySelectorAll(selector).forEach((element) => {
        const box = element.getBoundingClientRect();
        if (!box.width || box.bottom <= 0 || box.top >= innerHeight) return;
        animations.push(
          element.animate(
            [
              { opacity: 0, translate: offset + "px 0" },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: 330, delay: index * 35, easing: "cubic-bezier(.2,.8,.25,1)", fill: "backwards" },
          ),
        );
      });
    });
    return () => animations.forEach((animation) => animation.cancel());
  }, [lang]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        if (localStorage.getItem(key) === "en") setLang("en");
      } catch {
        /* Private browsing */
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    const member = location.pathname.match(/\/team\/([a-z]+)/i)?.[1];
    if (member) {
      document.title = member[0].toUpperCase() + member.slice(1) + " | Indicara";
    } else {
      document.title =
        lang === "en"
          ? "INDICARA — Design, Language, Education & Technology"
          : "INDICARA — Desain, Bahasa, Pendidikan & Teknologi";
    }
  }, [lang]);
  function change(value: Language) {
    if (value === lang) return;
    switched.current = true;
    setLang(value);
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Language still changes for the current page. */
    }
  }
  return <LanguageContext.Provider value={{ lang, change }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const { lang, change } = useContext(LanguageContext);
  const t = (id: string, en: string) => (lang === "en" ? en : id);
  return { lang, change, t };
}
export function LanguageSwitch() {
  const { lang, change, t } = useLanguage();
  return (
    <span className="locales" data-lang={lang} role="group" aria-label={t("Bahasa", "Language")}>
      {(["id", "en"] as const).map((code) => (
        <button
          type="button"
          lang={code}
          aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
          key={code}
          aria-pressed={code === lang}
          onClick={() => change(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </span>
  );
}
