"use client";
import { createContext, useContext, useEffect, useState } from "react";

type Language = "id" | "en";
const LanguageContext = createContext<{ lang: Language; change: (value: Language) => void }>({
  lang: "id",
  change: () => {},
});
const key = "indicara.lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("id");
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
    <span className="locales" role="group" aria-label={t("Bahasa", "Language")}>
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
