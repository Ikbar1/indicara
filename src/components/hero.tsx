"use client";
import { useLanguage } from "@/components/language";

import Image from "next/image";
import indi from "./indi.webp";
import { Icon } from "./icons";

function Sky() {
  // Deterministic star positions keep the server render and hydration identical.
  const frac = (i: number) => (((Math.sin(i * 63.71) * 7307.17) % 1) + 1) % 1;
  return (
    <div className="sky" aria-hidden="true">
      <svg width="100%" height="100%">
        {Array.from({ length: 90 }, (_, i) => (
          <circle
            key={i}
            cx={frac(i + 1) * 100 + "%"}
            cy={frac(501 + i) * 100 + "%"}
            r={0.4 + frac(232 + i) ** 4 * 1.2}
            opacity={0.16 + frac(791 + i) * 0.7}
            fill={i % 5 ? "white" : "#f43f5e"}
          />
        ))}
      </svg>
      <div className="planet" />
    </div>
  );
}

export default function Hero({ plan, ask, resume }: { plan: () => void; ask: () => void; resume: boolean }) {
  const { t } = useLanguage();
  return (
    <section className="launch" aria-label={t("Perkenalan", "Introduction")}>
      <Sky />
      <div className="wrap hero">
        <div className="pitch">
          <p className="signal">
            <i />
            {t("Terbuka untuk pesanan baru", "Open for new projects")}
          </p>
          <h1>
            {t("Ada ide?", "Got an idea?")}
            <br />
            {t("Kita wujudkan", "Let’s make it")}
            <span>.</span>
          </h1>
          <p className="lead">
            {t(
              "Butuh poster, terjemahan, atau bimbingan tugas? Kami juga membuat video, website, dan aplikasi khusus untuk UMKM.",
              "Need a poster, a translation, or a tutor? We also create videos, websites, and custom apps for small businesses.",
            )}
          </p>
          <div className="actions">
            <button className="pill primary" onClick={plan}>
              <Icon name="plan" />
              {resume ? t("Lanjutkan rencana", "Resume plan") : t("Rancang pesanan", "Plan my order")}
            </button>
            <a className="pill outline-btn" href="#services">
              {t("Lihat layanan", "Our services")} <Icon name="down" size={18} />
            </a>
          </div>
        </div>
        <button
          type="button"
          className="space"
          onClick={ask}
          aria-label={t("Tanya Indi", "Ask Indi")}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const box = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--dx", ((e.clientX - box.left) / box.width - 0.5) * 26 + "px");
            e.currentTarget.style.setProperty("--dy", ((e.clientY - box.top) / box.height - 0.5) * 26 + "px");
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty("--dx");
            e.currentTarget.style.removeProperty("--dy");
          }}
        >
          <span className="orbits" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="flight">
            <Image className="indi" src={indi} alt="" priority />
          </span>
          <span className="satellites" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="ask">
            <Icon name="chat" size={18} />
            {t("Tanya Indi", "Ask Indi")}
          </span>
        </button>
      </div>
    </section>
  );
}
