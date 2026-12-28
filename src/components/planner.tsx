"use client";

import { useEffect, useRef, useState } from "react";
import Panel from "./panel";
import { Icon } from "./icons";

import { useLanguage } from "./language";
import { services, groups, categories } from "./services";

// Keep the original labels as keys so existing drafts survive a language change.
function localPlan(draft: Draft, lang: "id" | "en") {
  const service = services[draft.kind];
  if (!service) return null;
  const item = service[lang];
  const picked = service.id.extras.flatMap((key, i) => (draft.features.includes(key) ? [i] : []));
  return {
    ...item,
    selected: picked.map((i) => item.extras[i]),
    steps: [
      ...service.id.checklist.map((key, i) => ({ key, label: item.checklist[i] })),
      ...picked.map((i) => ({ key: service.id.extras[i], label: item.tasks[i] })),
    ],
  };
}
type Draft = { kind: number; features: string[]; done: string[]; step: number };
function start(kind: number): Draft {
  return { kind, features: [], done: [], step: kind < 0 ? 0 : 1 };
}
const key = "indicara.plan.v1";
export function usePlan() {
  const [draft, update] = useState<Draft>(start(-1));
  const [storage, setStorage] = useState(false);
  useEffect(() => {
    function restore(e?: StorageEvent) {
      if (e?.key && e.key !== key) return;
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "null");
        if (!saved) {
          update(start(-1));
          setStorage(false);
          return;
        }
        const item = services[saved.kind]?.id;
        if (!item || !Number.isInteger(saved.kind) || ![0, 1, 2].includes(saved.step)) return;
        const features = item.extras.filter((x) => saved.features.includes(x));
        const done = [...item.checklist, ...features].filter((x) => saved.done.includes(x));
        update({ kind: saved.kind, step: saved.step, features, done });
        setStorage(true);
      } catch {
        /* Browsers can disable local storage. */
      }
    }
    const frame = requestAnimationFrame(() => restore());
    window.addEventListener("storage", restore);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", restore);
    };
  }, []);
  function save(value: Draft) {
    update(value);
    try {
      if (value.kind < 0) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
      setStorage(value.kind >= 0);
    } catch {
      setStorage(false);
    }
  }
  function choose(kind: number) {
    save(kind === draft.kind ? { ...draft, step: 1 } : start(kind));
  }
  return { draft, save, choose, storage };
}

// A shared link contains only the service and feature choices. Keep the
// recipient's own checklist untouched until they decide to use the plan.
function shareUrl(kind: number, features: string[]) {
  const options = services[kind].id.extras.map((x) => (features.includes(x) ? "1" : "0")).join("");
  return location.origin + location.pathname + "#rencana-" + kind + "-" + options;
}

export function SharedPlan({ model, onUse }: { model: ReturnType<typeof usePlan>; onUse: () => void }) {
  const { lang, t } = useLanguage();
  const [shared, setShared] = useState<Draft | null>(null);
  useEffect(() => {
    function read() {
      const match = /^#rencana-(\d+)-([01]+)$/.exec(location.hash);
      if (!match) return setShared(null);
      const kind = Number(match[1]);
      const service = services[kind]?.id;
      if (!service || match[2].length !== service.extras.length) return setShared(null);
      const features = service.extras.filter((_, i) => match[2][i] === "1");
      setShared({ ...start(kind), features, step: 2 });
    }
    const frame = requestAnimationFrame(read);
    window.addEventListener("hashchange", read);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", read);
    };
  }, []);
  if (!shared) return null;
  const service = localPlan(shared, lang)!;
  function close() {
    setShared(null);
    history.replaceState(history.state, "", location.pathname + location.search);
  }
  return (
    <Panel title={t("Rencana yang dibagikan", "Shared plan")} close={close}>
      <div className="planner">
        <h3 tabIndex={-1}>{service.name}</h3>
        <p>{service.description}</p>
        <h4>{t("Usulan pesanan", "Proposed items")}</h4>
        <ul>
          {[...service.base, ...service.selected].map((x) => (
            <li key={x}>
              <Icon name="check" size={17} />
              {x}
            </li>
          ))}
        </ul>
        {model.draft.kind >= 0 && (
          <small>
            {t(
              "Memakai rencana ini akan mengganti progres Anda di browser ini.",
              "Using this plan replaces your progress in this browser.",
            )}
          </small>
        )}
        <div className="actions">
          <button
            className="pill primary"
            onClick={() => {
              model.save(shared);
              close();
              onUse();
            }}
          >
            {t("Gunakan rencana ini", "Use this plan")} <Icon name="right" />
          </button>
        </div>
      </div>
    </Panel>
  );
}

function toggle(items: string[], value: string) {
  return items.includes(value) ? items.filter((x) => x !== value) : [...items, value];
}

export default function Planner({ model }: { model: ReturnType<typeof usePlan> }) {
  const { lang, t } = useLanguage();
  const { draft, save, choose, storage } = model;
  const { step, kind, features, done } = draft;
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dialog = root.current?.closest("dialog");
    if (dialog) dialog.scrollTop = 0;
    root.current?.querySelector("h3")?.focus({ preventScroll: true });
  }, [step]);
  const [copy, setCopy] = useState<"idle" | "ok" | "manual" | "url" | "link">("idle");
  const item = localPlan(draft, lang);
  const list = item?.steps ?? [];
  const brief = item
    ? [
        t("Halo Ikbar, saya ingin bertanya tentang layanan ", "Hi Ikbar, I’d like to ask about ") +
          item.name +
          ".",
        t("Tujuan saya: ", "My goal: ") + item.title + ".",
        t("Kebutuhan utama: ", "Main request: ") + item.base.join(", ") + ".",
        features.length ? t("Tambahan: ", "Extras: ") + item.selected.join(", ") + "." : "",
        t("Persiapan:", "Preparation:") +
          "\n" +
          list.map(({ key, label }) => (done.includes(key) ? "[x] " : "[ ] ") + label).join("\n"),
        t(
          "Boleh dibantu cek perkiraan biaya, waktu, dan langkah berikutnya? Terima kasih!",
          "Could you share the estimated cost, timeline, and next steps? Thank you!",
        ),
      ]
        .filter(Boolean)
        .join("\n\n")
    : "";
  const go = (step: number) => {
    setCopy("idle");
    save({ ...draft, step });
  };
  return (
    <div className="planner" ref={root}>
      <div className="steps" aria-label={t("Langkah ", "Step ") + (step + 1) + t(" dari 3", " of 3")}>
        {[t("Tujuan", "Goal"), t("Pilihan", "Options"), t("Ringkasan", "Summary")].map((label, i) => (
          <span key={label} aria-current={i === step ? "step" : undefined} data-complete={i <= step}>
            {label}
          </span>
        ))}
      </div>
      {step === 0 && (
        <>
          <h3 tabIndex={-1}>{t("Butuh bantuan apa?", "What do you need?")}</h3>
          <p>{t("Pilih satu layanan untuk memulai.", "Choose one service to get started.")}</p>
          <div className="choices">
            {groups.map((group, index) => (
              <div key={index}>
                <h4>{categories[lang][index]}</h4>
                {group.map((i) => (
                  <button key={i} onClick={() => choose(i)} aria-pressed={kind === i}>
                    <Icon name={services[i].icon} />
                    {services[i][lang].title}
                    <Icon name="right" />
                  </button>
                ))}
              </div>
            ))}
          </div>
          {kind >= 0 && (
            <small>
              {t(
                "Memilih tujuan lain akan mengganti rencana sebelumnya.",
                "Choosing another service replaces your previous plan.",
              )}
            </small>
          )}
        </>
      )}
      {step === 1 && item && (
        <>
          <h3 tabIndex={-1}>{item.name}</h3>
          <p>{t("Saran awal dari kami", "Suggested starting point")}</p>
          <ul>
            {item.base.map((x) => (
              <li key={x}>
                <Icon name="check" size={17} />
                {x}
              </li>
            ))}
          </ul>
          <p>{t("Ada yang ingin ditambahkan? Boleh dilewati.", "Any extras? This step is optional.")}</p>
          {services[kind].id.extras.map((x, i) => (
            <label key={x}>
              <input
                type="checkbox"
                checked={features.includes(x)}
                onChange={() =>
                  save({ ...draft, features: toggle(features, x), done: done.filter((y) => y !== x) })
                }
              />
              {item.extras[i]}
            </label>
          ))}
          <div className="actions">
            <button
              className="round"
              aria-label={t("Kembali ke tujuan", "Back to services")}
              onClick={() => go(0)}
            >
              <Icon name="back" />
            </button>
            <button className="pill primary" onClick={() => go(2)}>
              {t("Lihat rencana", "View plan")} <Icon name="right" />
            </button>
          </div>
        </>
      )}
      {step === 2 && item && (
        <>
          <h3 tabIndex={-1}>{item.name}</h3>
          <p>{item.description}</p>
          <h4>{t("Pilihan Anda", "Your selection")}</h4>
          <p>{[...item.base, ...item.selected].join(" · ")}</p>
          <h4>
            {t("Yang perlu disiapkan", "What to prepare")}{" "}
            <span>
              {done.length}/{list.length}
            </span>
          </h4>
          <progress
            max={list.length}
            value={done.length}
            aria-label={t("Persiapan selesai", "Preparation progress")}
          />
          {list.map(({ key: x, label }) => (
            <label key={x}>
              <input
                type="checkbox"
                checked={done.includes(x)}
                onChange={() => {
                  setCopy("idle");
                  save({ ...draft, done: toggle(done, x) });
                }}
              />
              {label}
            </label>
          ))}
          <div className="actions">
            <a
              className="pill primary"
              href={
                "mailto:workwithikbar@gmail.com?subject=" +
                encodeURIComponent(t("Pesanan Indicara — ", "Indicara order — ") + item.name) +
                "&body=" +
                encodeURIComponent(brief)
              }
            >
              <Icon name="mail" />
              {t("Buka draf email", "Draft email")}
            </a>
            <button
              className="round"
              title={t("Salin ringkasan", "Copy summary")}
              aria-label={t("Salin ringkasan", "Copy summary")}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(brief);
                  setCopy("ok");
                } catch {
                  setCopy("manual");
                }
              }}
            >
              <Icon name={copy === "ok" ? "check" : "copy"} />
            </button>
            <button
              className="round"
              title={t("Cetak atau simpan PDF", "Print or save PDF")}
              aria-label={t("Cetak atau simpan PDF", "Print or save PDF")}
              onClick={() => window.print()}
            >
              <Icon name="print" />
            </button>
          </div>
          {copy === "ok" && <small role="status">{t("Ringkasan disalin.", "Summary copied.")}</small>}
          {copy === "manual" && (
            <textarea
              aria-label={t("Salin ringkasan secara manual", "Copy summary manually")}
              readOnly
              value={brief}
              onFocus={(e) => e.target.select()}
            />
          )}
          <small>{t("Tujuan email", "Email to")} · workwithikbar@gmail.com</small>
          <div className="share">
            <button
              className="under"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(shareUrl(kind, features));
                  setCopy("url");
                } catch {
                  setCopy("link");
                }
              }}
            >
              {t("Salin tautan rencana", "Copy plan link")}
            </button>
            {copy === "url" && (
              <small role="status">
                {t(
                  "Tautan disalin tanpa progres persiapan Anda.",
                  "Link copied without your checklist progress.",
                )}
              </small>
            )}
            {copy === "link" && (
              <input
                type="text"
                aria-label={t("Salin tautan secara manual", "Copy link manually")}
                readOnly
                value={shareUrl(kind, features)}
                onFocus={(e) => e.target.select()}
              />
            )}
          </div>
          <div className="edit">
            <button onClick={() => go(1)}>{t("Ubah rencana", "Edit plan")}</button>
            <button
              onClick={() => {
                save(start(-1));
                setCopy("idle");
              }}
            >
              {t("Hapus & mulai lagi", "Reset plan")}
            </button>
          </div>
        </>
      )}
      {kind >= 0 && (
        <small>
          {storage
            ? t("Progres tersimpan di browser ini.", "Progress saved in this browser.")
            : t(
                "Penyimpanan browser tidak tersedia. Salin ringkasan sebelum keluar.",
                "Storage unavailable. Copy your summary before leaving.",
              )}
        </small>
      )}
    </div>
  );
}
