"use client";

import { useState } from "react";
import Hero from "@/components/hero";
import Showcase from "@/components/showcase";
import Panel from "@/components/panel";
import Planner, { usePlan, SharedPlan } from "@/components/planner";
import { services, groups, categories } from "@/components/services";
import Answers from "@/components/answers";
import { Icon } from "@/components/icons";
import { useLanguage } from "@/components/language";

const root = process.env.NEXT_PUBLIC_BASE_PATH || "";
const extension = process.env.NODE_ENV === "production" ? ".html" : "";
const steps = {
  id: [
    [
      "Cerita dulu",
      "Butuh apa, untuk siapa, dan kapan? Contoh desain, potongan naskah, atau sketsa sederhana bisa membantu kami memahami keinginan Anda.",
    ],
    [
      "Sepakati biaya dan jadwal",
      "Kita tentukan hasil yang Anda terima, waktu pengerjaan, biaya, dan kesempatan revisi. Kalau ada biaya tambahan seperti hosting, kami rincikan sejak awal.",
    ],
    [
      "Lihat hasil awal",
      "Cek draf desain, baca hasil terjemahan, atau coba prototipe. Untuk sesi belajar, kita bahas bersama bagian yang masih sulit.",
    ],
    [
      "Terima hasilnya",
      "Kami serahkan file, materi belajar, atau akses sistem sesuai kesepakatan. Bila perlu, kami tunjukkan cara memakai dan memperbaruinya.",
    ],
  ],
  en: [
    [
      "Tell us what you need",
      "What are you working on, who is it for, and when is it due? A reference image, text sample, or rough sketch is a good start.",
    ],
    [
      "Agree on price and timing",
      "We’ll confirm the deliverables, timeline, cost, and revisions. We’ll list any extras like hosting up front.",
    ],
    [
      "Review together",
      "Check a design draft, read your translation, or try a prototype. In a tutoring session, we’ll work through the parts you find tricky.",
    ],
    [
      "Get the finished work",
      "We’ll hand over the agreed files, learning materials, or system access and show you how to use or update them if needed.",
    ],
  ],
};
export default function HomePage() {
  const { lang, t } = useLanguage();
  const [group, setGroup] = useState(0);
  const [panel, open] = useState<"ask" | "plan" | null>(null);
  const [replace, setReplace] = useState<number | null>(null);
  const model = usePlan();
  const resume = model.draft.kind >= 0;
  const order = t("Rancang pesanan", "Plan my order");
  const cta = resume ? t("Lanjutkan rencana", "Resume plan") : order;
  function plan() {
    open("plan");
  }
  function explore(i: number) {
    if (resume && model.draft.kind !== i) {
      setReplace(i);
      return;
    }
    model.choose(i);
    plan();
  }
  return (
    <div className="studio">
      <SharedPlan model={model} onUse={plan} />
      <Hero plan={plan} ask={() => open("ask")} resume={resume} />
      <section id="services" className="wrap catalogue">
        <div className="section-head">
          <h2>
            <Icon name="layers" />
            {t("Layanan", "Services")}
          </h2>
          <a className="work-link" href="#projects">
            {t("Lihat karya", "See our work")} <Icon name="down" size={17} />
          </a>
        </div>
        <div className="filters" role="group" aria-label={t("Kategori layanan", "Service categories")}>
          {categories[lang].map((label, i) => (
            <button
              type="button"
              key={i}
              aria-pressed={group === i}
              aria-controls="service-list"
              onClick={() => setGroup(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="split">
          <div id="service-list" aria-live="polite">
            {groups[group].map((i) => (
              <button className="service" key={i} onClick={() => explore(i)}>
                <Icon name={services[i].icon} size={26} />
                <span>
                  <strong>{services[i][lang].name}</strong>
                  {services[i][lang].description}
                </span>
                <Icon name="up" />
              </button>
            ))}
          </div>
          <aside className="pricing">
            <h3>{t("Takut harga mahal?", "Worried about cost?")}</h3>
            <p>
              {t(
                "Tenang, harga kami bersaing dan bisa dibicarakan. Ceritakan kebutuhan dan anggaran Anda, lalu kita pilih mana yang paling penting dulu.",
                "Our rates are competitive and open to discussion. Tell us what you need and your budget, and we’ll work out what to prioritise.",
              )}
            </p>
            <button className="pill primary" onClick={plan}>
              <Icon name="plan" />
              {cta}
            </button>
          </aside>
        </div>
      </section>
      <Showcase plan={plan} />
      <section id="process" className="wrap split">
        <h2>
          <Icon name="route" />
          {t("Cara kerja kami", "How it works")}
        </h2>
        <ol>
          {steps[lang].map(([title, body], i) => (
            <li key={i}>
              <span>{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="team" className="wrap split">
        <h2>
          <Icon name="team" />
          {t("Tim Indicara", "Meet the team")}
        </h2>
        <div>
          <p>
            {t(
              "Kami berenam di Indicara. Cukup ceritakan kebutuhan Anda ke Ikbar. Kalau satu pesanan butuh beberapa keahlian, kami akan mengerjakannya bersama.",
              "There are six of us at Indicara. Tell Ikbar what you need. When a request calls for different skills, we’ll bring the right people together.",
            )}
          </p>
          <div className="members">
            {["Ikbar", "Lazuardi", "Syena", "Akhnaf", "Edwar", "Adiyat"].map((name) => (
              <a
                key={name}
                href={
                  name === "Ikbar"
                    ? "https://ikbar1.github.io/"
                    : root + "/team/" + name.toLowerCase() + extension
                }
              >
                {name}
                <Icon name="up" size={16} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="faq" className="wrap split">
        <div>
          <h2>
            <Icon name="help" />
            {t("Sering ditanya", "FAQs")}
          </h2>
          <p>
            {t("Masih ada yang ingin ditanyakan?", "Still have questions?")}{" "}
            <a className="under" href="#contact">
              {t("Hubungi Ikbar.", "Ask Ikbar.")}
            </a>
          </p>
        </div>
        <Answers key={lang} plan={plan} />
      </section>
      <section id="contact" className="inbox">
        <div className="wrap">
          <h2>
            {t("Cerita dulu, yuk", "Let’s talk")}
            <span>.</span>
          </h2>
          <p>
            {t(
              "Dari satu halaman sampai satu sistem, mulai dengan cerita singkat saja.",
              "From a single page to a complete system, a short message is all it takes.",
            )}
          </p>
          <div className="actions">
            <a
              className="pill primary"
              href={
                "mailto:workwithikbar@gmail.com?subject=" +
                encodeURIComponent(t("Tanya layanan Indicara", "Indicara service enquiry"))
              }
            >
              <Icon name="mail" />
              Email Ikbar
            </a>
            <button className="pill outline-btn" onClick={plan}>
              {cta}
              <Icon name="plan" />
            </button>
          </div>
          <a className="under" href="mailto:workwithikbar@gmail.com">
            workwithikbar@gmail.com
          </a>
        </div>
      </section>
      {replace !== null && (
        <Panel title={services[replace][lang].name} close={() => setReplace(null)}>
          <p>
            {t(
              "Mengganti layanan akan menghapus progres rencana sebelumnya. Mau mulai dengan layanan ini?",
              "Changing services will replace your saved plan and checklist. Start with this service?",
            )}
          </p>
          <div className="actions">
            <button
              className="pill primary"
              onClick={() => {
                model.choose(replace);
                setReplace(null);
                plan();
              }}
            >
              {t("Ganti layanan", "Change service")}
            </button>
            <button className="pill outline-btn" onClick={() => setReplace(null)}>
              {t("Batal", "Cancel")}
            </button>
          </div>
        </Panel>
      )}
      {panel && (
        <Panel
          key={panel}
          title={panel === "ask" ? t("Tanya Indi", "Ask Indi") : order}
          close={() => open(null)}
        >
          {panel === "ask" ? <Answers compact plan={plan} /> : <Planner model={model} />}
        </Panel>
      )}
    </div>
  );
}
