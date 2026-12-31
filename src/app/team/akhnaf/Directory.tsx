"use client";

import Image from "next/image";
import { useState, Fragment } from "react";
import { Icon } from "@/components/icons";
import { LanguageSwitch, useLanguage } from "@/components/language";
import Pixel, { type Sprite } from "./Pixel";
import panorama from "./fuji.webp";
import s from "./directory.module.css";

const home = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/";

type Copy = [string, string];
const categories = {
  skills: ["Keahlian", "Skills"],
  study: ["Pendidikan", "Education"],
  certificate: ["Sertifikasi", "Certificate"],
  work: ["Pengalaman", "Experience"],
} satisfies Record<string, Copy>;

type Entry = {
  icon: Sprite;
  category: keyof typeof categories;
  title: Copy;
  info: Copy;
  detail: Copy;
};

const entries: Entry[] = [
  {
    icon: "paper",
    category: "skills",
    title: ["Penerjemahan Jepang–Indonesia", "Japanese–Indonesian translation"],
    info: ["Teks", "Text"],
    detail: [
      "Punya pesan atau pengumuman dalam bahasa Jepang? Saya bisa bantu menerjemahkannya ke bahasa Indonesia agar maksudnya mudah dipahami.",
      "Have a message or notice in Japanese? I can translate it into clear, natural Indonesian.",
    ],
  },
  {
    icon: "talk",
    category: "skills",
    title: ["Ragam bahasa dan pilihan kata", "Tone and word choice"],
    info: ["Konteks", "Context"],
    detail: [
      "Ucapan terima kasih untuk teman dan untuk tamu hotel tentu berbeda. Saya bantu memilih ungkapan bahasa Jepang yang pas untuk orang yang akan membacanya.",
      "Thanking a friend is different from thanking a hotel guest. I can help you choose Japanese expressions that fit your reader.",
    ],
  },
  {
    icon: "medal",
    category: "certificate",
    title: ["Bahasa Jepang tingkat N3", "Japanese language proficiency N3"],
    info: ["2025", "2025"],
    detail: [
      "Saya meraih sertifikat bahasa Jepang tingkat N3 pada 2025. Salah satu contohnya, saya bisa mengikuti percakapan sehari-hari dalam bahasa Jepang.",
      "I earned my N3 Japanese language certificate in 2025. This includes understanding conversations in everyday Japanese.",
    ],
  },
  {
    icon: "book",
    category: "study",
    title: ["S1 Sastra Jepang", "Bachelor’s in Japanese Literature"],
    info: ["2026", "2026"],
    detail: [
      "Saya menempuh S1 Sastra Jepang. Saat menerjemahkan dialog, saya memperhatikan hubungan antartokoh untuk menentukan seberapa formal bahasanya.",
      "I studied Japanese literature. When translating dialogue, I consider how the characters relate to each other to decide how formal their language should be.",
    ],
  },
  {
    icon: "briefcase",
    category: "work",
    title: ["Hotel Green Plaza", "Hotel Green Plaza"],
    info: ["1 tahun", "1 year"],
    detail: [
      "Saya menjalani magang selama satu tahun di Hotel Green Plaza. Di dunia perhotelan, cara menyapa dan menyampaikan informasi kepada tamu sangat penting.",
      "I spent a year as a hospitality intern at Hotel Green Plaza. In hospitality, how you greet guests and share information matters.",
    ],
  },
  {
    icon: "briefcase",
    category: "work",
    title: ["PRUL Market Toys", "PRUL Market Toys"],
    info: ["2 bulan", "2 months"],
    detail: [
      "Saya bekerja paruh waktu di PRUL Market Toys selama dua bulan.",
      "I worked part-time at PRUL Market Toys for two months.",
    ],
  },
];

function Archive() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Entry | null>(null);
  const result = entries.filter((row) =>
    [...categories[row.category], ...row.title, ...row.info, ...row.detail]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <section id="archive" className={s.panel} aria-labelledby="archive-title">
      <div className={s.bar}>
        <h2 id="archive-title">
          <Pixel name="folder" size={23} />
          {t("Arsip profil", "Profile archive")}
        </h2>
        <label className={s.search}>
          <Icon name="search" size={16} />
          <input
            type="search"
            placeholder={t("Cari di arsip…", "Search…")}
            aria-label={t("Cari di arsip", "Search archive")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <table className={s.archive}>
        <thead>
          <tr>
            <th>{t("Kategori", "Category")}</th>
            <th>{t("Judul", "Title")}</th>
            <th>Info</th>
          </tr>
        </thead>
        <tbody key={lang} className={s.enter}>
          {result.map((row, index) => {
            const open = expanded === row;
            const id = "details-" + entries.indexOf(row);
            return (
              <Fragment key={id}>
                <tr className={s.record} data-shade={index % 2} data-open={open}>
                  <td>
                    <span>
                      <Pixel name={row.icon} />
                      {t(...categories[row.category])}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={id}
                      onClick={() => setExpanded(open ? null : row)}
                    >
                      {t(...row.title)}
                    </button>
                  </td>
                  <td>
                    {t(...row.info)}
                    <i aria-hidden="true" />
                  </td>
                </tr>
                <tr hidden={!open} id={id}>
                  <td className={s.detail} colSpan={3}>
                    <p className={s.enter}>{t(...row.detail)}</p>
                  </td>
                </tr>
              </Fragment>
            );
          })}
          {!result.length && (
            <tr>
              <td colSpan={3} className={s.empty}>
                {t("Tidak ada yang cocok.", "No results found.")}{" "}
                <button onClick={() => setQuery("")}>{t("Tampilkan semua", "Show all")}</button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className={s.status}>
        <span role="status">
          {result.length} {t("dari", "of")} {entries.length} {t("entri", "entries")}
        </span>
        <span>{t("Klik judul untuk melihat detail", "Click a title for details")}</span>
      </div>
    </section>
  );
}

const words: [string, string, string, string][] = [
  ["桜", "sakura", "Bunga sakura", "Cherry blossom"],
  ["猫", "neko", "Kucing", "Cat"],
  ["山", "yama", "Gunung", "Mountain"],
  ["湖", "mizuumi", "Danau", "Lake"],
  ["春", "haru", "Musim semi", "Spring"],
  ["空", "sora", "Langit", "Sky"],
  ["風", "kaze", "Angin", "Wind"],
  ["旅", "tabi", "Perjalanan", "Journey"],
  ["言葉", "kotoba", "Kata", "Word"],
  ["友達", "tomodachi", "Teman", "Friend"],
];

function Dictionary() {
  const { lang, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [kanji, romaji, id, en] = words[index];
  function move(step: number) {
    setIndex((index + step + words.length) % words.length);
    setRevealed(false);
  }
  return (
    <section className={s.panel} id="dictionary" aria-labelledby="mini-title">
      <div className={s.bar}>
        <h2 id="mini-title">
          <Pixel name="book" size={22} />
          {t("Kamus mini", "Mini dictionary")}
        </h2>
        <span className={s.count}>
          {String(index + 1).padStart(2, "0")} / {words.length}
        </span>
      </div>
      <div className={s.dictionary}>
        <div aria-live="polite" aria-atomic="true" className={s.sheet}>
          <div key={index + lang} className={s.flip}>
            <p lang="ja">{kanji}</p>
            <em lang="ja-Latn">{romaji}</em>
            {quiz && !revealed ? (
              <button className={s.answer} onClick={() => setRevealed(true)}>
                {t("Lihat arti", "Show meaning")}
              </button>
            ) : (
              <strong className={s.enter}>{t(id, en)}</strong>
            )}
          </div>
        </div>
        <div className={s.controls}>
          <button onClick={() => move(-1)} aria-label={t("Kata sebelumnya", "Previous word")}>
            <Icon name="back" size={18} />
          </button>
          <button
            aria-pressed={quiz}
            onClick={() => {
              setQuiz(!quiz);
              setRevealed(false);
            }}
          >
            {quiz ? t("Akhiri kuis", "End quiz") : t("Tebak arti", "Quiz me")}
          </button>
          <button onClick={() => move(1)} aria-label={t("Kata berikutnya", "Next word")}>
            <Icon name="right" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function Landscape() {
  const { t } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  return (
    <div className={s.scene}>
      <div className={s.art}>
        <Image src={panorama} alt="" priority />
        <button
          type="button"
          className={s.cat}
          aria-expanded={speaking}
          aria-label={t("Belajar kata Jepang dengan kucing", "Learn a Japanese word with the cat")}
          onClick={() => setSpeaking(!speaking)}
        >
          <span aria-live="polite">
            {speaking ? (
              <>
                <b lang="ja">猫</b> · neko · {t("Kucing", "Cat")}
              </>
            ) : (
              <b lang="ja">にゃ〜!</b>
            )}
          </span>
        </button>
      </div>
    </div>
  );
}

export default function Directory() {
  const { lang, t } = useLanguage();
  return (
    <div className={s.directory}>
      <div className={s.top}>
        <nav className={s.wrap} aria-label={t("Menu Akhnaf", "Akhnaf menu")}>
          <a className={s.logo} href="#top">
            <Pixel name="cat" size={32} />
            Akhnaf
          </a>
          <a href="#archive">{t("Arsip profil", "Profile archive")}</a>
          <a href="#dictionary">{t("Kamus mini", "Mini dictionary")}</a>
          <a className={s.back} href={home + "#team"}>
            <Icon name="back" size={16} /> Indicara
          </a>
          <LanguageSwitch />
        </nav>
      </div>
      <div className={s.wrap}>
        <div className={s.banner}>
          <Landscape />
          <div className={s.petals} aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 57 + i * 5.5 + "%",
                  animationDelay: -i * 2.55 + "s",
                  animationDuration: 7 + (i % 4) + "s",
                }}
              />
            ))}
          </div>
          <div className={s.intro}>
            <div lang="ja" className={s.greeting}>
              <Pixel name="blossom" />
              こんにちは！
            </div>
            <h1>
              Akhnaf <span lang="ja">アクナフ</span>
            </h1>
            <div className={s.enter} key={lang}>
              <a className={s.contact} href={home + "#contact"}>
                <Icon name="mail" size={17} />
                {t("Diskusi proyek", "Discuss a project")}
              </a>
            </div>
          </div>
        </div>
        <div className={s.grid}>
          <Archive />
          <Dictionary />
        </div>
        <div className={s.bottom}>
          <span>
            <Pixel name="blossom" size={16} /> Akhnaf · <a href={home}>Indicara</a>
          </span>
          <a href="#top">{t("Kembali ke atas", "Back to top")} ↑</a>
        </div>
      </div>
    </div>
  );
}
