"use client";

import { useLanguage, LanguageSwitch } from "./language";
import { Brand } from "./brand";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "./icons";

const links = [
  ["top", "Beranda", "Home"],
  ["services", "Layanan", "Services"],
  ["projects", "Karya", "Work"],
  ["process", "Proses", "Process"],
  ["team", "Tim", "Team"],
  ["faq", "FAQ", "FAQ"],
];

export default function Navbar() {
  const { t } = useLanguage();
  const [open, toggle] = useState(false);
  const [active, setActive] = useState("top");
  const home = usePathname() === "/";
  useEffect(() => {
    if (!home) return;
    const targets = links.map(([id]) => document.getElementById(id));
    function update() {
      let current = "top";
      for (const section of targets) {
        if (section && section.getBoundingClientRect().top <= innerHeight * 0.33) current = section.id;
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);
  const root = home ? "" : (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/";
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <nav
        className="wrap"
        aria-label={t("Navigasi utama", "Main navigation")}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) toggle(false);
        }}
      >
        <a href={root + "#top"} className="logo">
          <Brand />
        </a>
        <button
          className="menu"
          aria-controls="navigation"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
        <div className="links" id="navigation" data-open={open}>
          {links.map(([id, name, en]) => (
            <a key={id} href={root + "#" + id} aria-current={home && active === id ? "location" : undefined}>
              {t(name, en)}
            </a>
          ))}
        </div>
        <LanguageSwitch />
        <a href={root + "#contact"} className="pill outline-btn">
          <span>{t("Hubungi kami", "Contact us")}</span> <Icon name="mail" size={17} />
        </a>
      </nav>
    </header>
  );
}
