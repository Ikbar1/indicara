"use client";
import { useLanguage } from "./language";
export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer>
      <div className="wrap">
        © {new Date().getFullYear()} Indicara <a href="#top">{t("Kembali ke atas", "Back to top")} ↑</a>
      </div>
    </footer>
  );
}
