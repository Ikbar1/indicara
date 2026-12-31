"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { LanguageSwitch, useLanguage } from "@/components/language";
import { Icon } from "@/components/icons";
import { home, email, projects, experience, art } from "./works";
import s from "./portfolio.module.css";

const wrap = (n: number, size: number) => ((n % size) + size) % size;

function Folder({ unpacked, onOpen }: { unpacked: boolean; onOpen: () => void }) {
  const { t } = useLanguage();
  return (
    <button
      aria-label={t("Buka portofolio Lazuardi", "Open Lazuardi’s portfolio")}
      className={s.folder}
      tabIndex={unpacked ? -1 : 0}
      aria-hidden={unpacked}
      onClick={onOpen}
    >
      <span className={s.flap}>
        <span className={s.stamp}>
          <span className={s.mark}>LAZUARDI</span>
          <span className={s.signature}>Dimas Prasetyo</span>
        </span>
        <span className={s.oval}>{t("Portofolio", "Portfolio")}</span>
        <span className={s.clip} />
        <span className={s.code} />
        <Image className={s.bean} src={art("bean-0")} width={409} height={460} alt="" priority />
        <Image className={s.lemon} src={art("lemon-0")} width={459} height={460} alt="" priority />
        <Image className={s.matcha} src={art("matcha-0")} width={432} height={460} alt="" priority />
      </span>
      <span className={s.invite}>
        {t("Klik untuk buka", "Click to open")}
        <svg
          aria-hidden="true"
          viewBox="0 0 68 46"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 40Q56 46 56 4M44 17L56 3l9 16" />
        </svg>
      </span>
    </button>
  );
}

function Bio() {
  const { t, lang } = useLanguage();
  return (
    <section className={s.bio} id="profile" aria-labelledby="profile-title">
      <div className={s.resume}>
        <div key={lang} className={s.in}>
          <h2 id="profile-title">
            {t("Halo, saya", "Hi, I’m")}
            <br />
            <span>Lazuardi.</span>
          </h2>
          <p>
            {t(
              "Saya desainer grafis lulusan Manajemen Universitas Pendidikan Indonesia. Sebelum mulai mendesain, biasanya saya tanya dulu, “Siapa yang bakal lihat desain ini?”",
              "I’m a graphic designer with a degree in Management from Universitas Pendidikan Indonesia. The first thing I usually ask is “Who’s going to see this?”",
            )}
          </p>
          <p>
            {t(
              "Saya pakai Figma dan Canva untuk membuat poster, presentasi, dan konten media sosial. Kalau kamu sudah punya bahan tapi masih bingung menyusunnya, kita bisa mulai dari situ.",
              "I work in Figma and Canva to create posters, presentations and social posts. If you already have the content but aren’t sure how to put it together, we can start there.",
            )}
          </p>
          <div className={s.links}>
            <a href="https://linkedin.com/in/lazuardidimasprasetyo" target="_blank" rel="noopener noreferrer">
              LinkedIn <Icon name="up" size={16} />
            </a>
          </div>
        </div>
        <div className={s.history}>
          <h3>{t("Pengalaman", "Experience")}</h3>
          {experience.map((job) => (
            <details key={job.title}>
              <summary>
                {job.title}
                <span>{t(...job.time)}</span>
                <Icon name="plus" size={18} />
              </summary>
              <p>{t(...job.description)}</p>
            </details>
          ))}
        </div>
      </div>
      <div className={s.end}>
        <a href={email}>
          {t("Ngobrol, yuk!", "Let’s talk!")} <Icon name="up" size={35} />
        </a>
        <a href="#gallery">{t("Kembali ke galeri", "Back to gallery")} ↑</a>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const { t, lang } = useLanguage();
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [slide, setSlide] = useState(0);
  const [viewing, setViewing] = useState(false);
  const [list, setList] = useState(false);
  const current = projects[cursor];
  const name = (i: number) =>
    lang === "en" ? (projects[i].englishName ?? projects[i].name) : projects[i].name;
  const modal = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLElement>(null);
  const origin = useRef<DOMRect | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const touch = useRef<[number, number] | null>(null);

  function swipeStart(e: TouchEvent) {
    const finger = e.touches[0];
    touch.current = e.touches.length === 1 ? [finger.clientX, finger.clientY] : null;
  }
  function swipeEnd(e: TouchEvent) {
    if (!touch.current) return;
    const [x, y] = touch.current;
    touch.current = null;
    const dx = e.changedTouches[0].clientX - x;
    if (Math.abs(dx) > 42 && Math.abs(dx) > 1.5 * Math.abs(e.changedTouches[0].clientY - y))
      step(dx < 0 ? 1 : -1);
  }
  function step(by: number) {
    if (viewing) setSlide((n) => wrap(n + by, current.files.length));
    else setCursor((n) => wrap(n + by, projects.length));
  }
  // Carry the selected print into the viewer using its actual position on screen.
  useLayoutEffect(() => {
    const box = origin.current;
    const sheet = frame.current;
    if (!viewing || !box || !sheet || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = sheet.getBoundingClientRect();
    const dx = box.left + box.width / 2 - target.left - target.width / 2;
    const dy = box.top + box.height / 2 - target.top - target.height / 2;
    const scale = Math.min(box.width / target.width, box.height / target.height);
    const motion = sheet.animate(
      [
        { transform: "translate(" + dx + "px, " + dy + "px) scale(" + scale + ") rotate(-2deg)" },
        { transform: "none" },
      ],
      { duration: 540, easing: "cubic-bezier(.2,.85,.22,1)" },
    );
    return () => motion.cancel();
  }, [viewing]);
  function inspect(i: number, source?: HTMLElement) {
    origin.current =
      (source ?? stage.current?.querySelector('[data-slot="0"]'))?.getBoundingClientRect() ?? null;
    setCursor(i);
    setSlide(0);
    setViewing(true);
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }
  function toggle() {
    setList(false);
    setOpening(!opened);
    setOpened(!opened);
    stage.current?.focus({ preventScroll: true });
    if (opened && location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
  useEffect(() => {
    if (!opening) return;
    const timer = window.setTimeout(() => setOpening(false), 1350);
    return () => clearTimeout(timer);
  }, [opening]);
  useEffect(() => {
    const reveal = () => {
      if (location.hash === "#profile" || location.hash === "#gallery") setOpened(true);
    };
    const id = requestAnimationFrame(reveal);
    window.addEventListener("hashchange", reveal);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("hashchange", reveal);
    };
  }, []);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (!opened || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "Escape" && !viewing) {
        if (list) setList(false);
        else if (window.scrollY < 5) {
          setOpened(false);
          setOpening(false);
          if (location.hash) history.replaceState(null, "", location.pathname + location.search);
        }
      }
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (!viewing && (list || window.scrollY > innerHeight * 0.65)) return;
      e.preventDefault();
      const by = e.key === "ArrowLeft" ? -1 : 1;
      if (viewing) setSlide((n) => wrap(n + by, current.files.length));
      else setCursor((n) => wrap(n + by, projects.length));
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [opened, viewing, list, current]);
  const arrows = (next: boolean, detail = false) => (
    <button
      className={s.arrow}
      aria-label={
        detail
          ? next
            ? t("Gambar berikutnya", "Next image")
            : t("Gambar sebelumnya", "Previous image")
          : next
            ? t("Proyek berikutnya", "Next project")
            : t("Proyek sebelumnya", "Previous project")
      }
      onClick={() => step(next ? 1 : -1)}
    >
      <Icon name={next ? "right" : "back"} size={22} />
    </button>
  );
  return (
    <div className={s.portfolio} data-open={opened} data-opening={opening && opened}>
      <section
        className={s.stage}
        tabIndex={-1}
        ref={stage}
        id="gallery"
        aria-label={t("Portofolio Lazuardi", "Lazuardi’s portfolio")}
      >
        <nav className={s.nav}>
          <a href={home + "#team"}>
            <Icon name="back" size={17} /> Indicara
          </a>
          <h1 className={s.byline}>Lazuardi Dimas Prasetyo</h1>
          <LanguageSwitch />
        </nav>
        <div className={s.desk} data-list={list}>
          <div className={s.backboard} aria-hidden="true">
            <span>LD / 26</span>
          </div>
          <div className={s.deck} onTouchStart={swipeStart} onTouchEnd={swipeEnd} inert={!opened || list}>
            {projects.map((p, i) => {
              const slot = wrap(i - cursor + 3, projects.length) - 3;
              return (
                <button
                  key={p.name}
                  className={s.print}
                  data-slot={slot}
                  tabIndex={slot === 0 ? 0 : -1}
                  style={{ "--order": Math.abs(slot) } as CSSProperties}
                  aria-label={slot === 0 ? t("Buka ", "Open ") + name(i) : name(i)}
                  aria-hidden={Math.abs(slot) === 3}
                  onClick={() => {
                    if (!opened) return;
                    if (slot === 0) inspect(i);
                    else setCursor(i);
                  }}
                >
                  <Image
                    src={art(p.files[0])}
                    alt=""
                    width={640}
                    height={840}
                    priority={Math.abs(slot) < 2}
                    loading={Math.abs(slot) < 2 ? undefined : "eager"}
                  />
                  <span className={s.enlarge}>
                    <Icon name="up" />
                  </span>
                </button>
              );
            })}
          </div>
          <Folder unpacked={opened} onOpen={toggle} />
          {list && (
            <div className={s.list}>
              {projects.map((p, i) => (
                <button
                  key={p.name}
                  onClick={(event) => inspect(i, event.currentTarget.querySelector("img") ?? undefined)}
                >
                  <Image src={art(p.files[0])} alt="" width={68} height={85} />
                  <strong>{name(i)}</strong>
                  <span>{t(...p.kind)}</span>
                  <Icon name="up" size={20} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={s.controls} inert={!opened}>
          {!list && (
            <div className={s.caption}>
              {arrows(false)}
              <button onClick={() => inspect(cursor)} aria-live="polite">
                <span key={lang + cursor} className={s.in}>
                  <strong>{name(cursor)}</strong>
                  {t(...current.kind)}
                </span>
              </button>
              {arrows(true)}
            </div>
          )}
          <div className={s.tools}>
            <button onClick={toggle}>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M2 19V5a1 1 0 011-1h6l2 3h10a1 1 0 011 1v11a1 1 0 01-1 1H3a1 1 0 01-1-1ZM2 10h20" />
              </svg>
              {t("Tutup map", "Close folder")}
            </button>
            <button aria-pressed={list} onClick={() => setList(!list)}>
              <Icon name={list ? "gallery" : "menu"} size={17} />
              {list ? t("Galeri", "Gallery") : t("Daftar karya", "Project list")}
            </button>
            <a href="#profile">
              {t("Profil", "About")} <Icon name="down" size={16} />
            </a>
          </div>
        </div>
      </section>
      <div hidden={!opened}>
        <Bio />
      </div>
      <dialog ref={modal} className={s.viewer} aria-label={name(cursor)} onClose={() => setViewing(false)}>
        {viewing && (
          <div className={s.spread}>
            <button
              autoFocus
              className={s.close}
              aria-label={t("Tutup", "Close")}
              onClick={() => modal.current?.close()}
            >
              <Icon name="close" />
            </button>
            <div ref={frame} className={s.frame} onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
              <Image
                key={current.files[slide]}
                src={art(current.files[slide])}
                width={1250}
                height={1530}
                alt={name(cursor) + " — " + t(...current.kind) + " " + (slide + 1)}
                loading="eager"
                className={s.in}
              />
            </div>
            <div className={s.note}>
              <div className={s.pages}>
                {arrows(false, true)}
                <span aria-live="polite">
                  {slide + 1} / {current.files.length}
                </span>
                {arrows(true, true)}
              </div>
              <h2>{name(cursor)}</h2>
              <h3>{t(...current.kind)}</h3>
              <p>{t(...current.about)}</p>
              <div className={s.thumbs}>
                {current.files.map((file, i) => (
                  <button
                    key={file}
                    aria-label={t("Gambar ", "Image ") + (i + 1)}
                    aria-pressed={slide === i}
                    onClick={() => setSlide(i)}
                  >
                    <Image src={art(file)} width={64} height={80} alt="" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
