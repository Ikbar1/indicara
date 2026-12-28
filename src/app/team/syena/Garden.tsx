"use client";
import { LanguageSwitch, useLanguage } from "@/components/language";
import styles from "./garden.module.css";
import ScrollReveal from "./ScrollReveal";
import Storybook from "./Storybook";

const historyId = [
  [
    "Maret 2026 – sekarang",
    "Tutor bahasa Indonesia dan bahasa Inggris",
    "Vincular",
    "Di kelas online, saya membantu pelajar dari berbagai negara, terutama penutur bahasa Jepang, mulai belajar bahasa Indonesia dan bahasa Inggris.",
  ],
  [
    "2026",
    "Guru prasekolah dan TK",
    "Kinderfield",
    "Di empat kelas prasekolah yang saya ajar, anak-anak belajar mengenal huruf dan angka sambil bermain, menggambar, dan membuat prakarya. Setiap minggu saya mencatat perkembangan mereka untuk dibagikan kepada orang tua.",
  ],
  [
    "2026",
    "Tim perencanaan kegiatan belajar",
    "Banda Neira Youth Summit",
    "Saat ikut merancang kegiatan, saya mengusulkan dua permainan. Lewat Hunter x Princess, anak-anak bisa berlatih kosakata. Untuk latihan berkenalan dalam bahasa Inggris, saya mengusulkan roda putar.",
  ],
  [
    "2024",
    "Magang mengajar bahasa Inggris",
    "SMAN 4 Malang",
    "Selama dua bulan saya mengajar bahasa Inggris di kelas X. Saya juga menyiapkan materi dan menyusun soal untuk melihat sejauh mana siswa memahami pelajaran.",
  ],
  [
    "6 bulan",
    "Pengajar anak usia dini",
    "MSIB Kampus Merdeka",
    "Saya mengajak anak-anak belajar bahasa Inggris lewat dongeng, permainan, dan seni. Dari cerita yang kami baca, kami juga belajar tentang sikap baik sehari-hari.",
  ],
  [
    "2023",
    "Relawan pengajar",
    "KKN di SMP negeri",
    "Selama dua bulan saya mengajar bahasa Inggris di SMP. Saya memilih contoh dari keseharian siswa supaya mereka lebih mudah menghubungkan kata baru dengan hal yang sudah mereka kenal.",
  ],
];

const historyEn = [
  [
    "March 2026 – present",
    "Indonesian and English tutor",
    "Vincular",
    "I teach introductory Indonesian and English online to learners from around the world, particularly Japanese speakers.",
  ],
  [
    "2026",
    "Preschool and kindergarten teacher",
    "Kinderfield",
    "In four classes, I helped children explore letters and numbers through games, drawing, and crafts. I shared weekly progress notes with their parents.",
  ],
  [
    "2026",
    "Learning activity planner",
    "Banda Neira Youth Summit",
    "I proposed two learning games. Hunter x Princess gave children a way to practise vocabulary, and a spinning wheel helped them introduce themselves in English.",
  ],
  [
    "2024",
    "English teaching intern",
    "SMAN 4 Malang",
    "I taught English to tenth graders for two months, prepared lessons, and wrote quizzes to check their understanding.",
  ],
  [
    "6 months",
    "Early childhood educator",
    "MSIB Kampus Merdeka",
    "We explored English through stories, games, and art. We also talked about the everyday choices made by characters in our books.",
  ],
  [
    "2023",
    "Volunteer teacher",
    "Community service at a public middle school",
    "I taught English for two months, using familiar examples to help students connect new vocabulary to their daily lives.",
  ],
];
export default function Garden() {
  const { lang, t } = useLanguage();
  const experience = lang === "en" ? historyEn : historyId;
  const home = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/";
  return (
    <div className={styles.garden}>
      <ScrollReveal />
      <Storybook />
      <nav aria-label={t("Portofolio Syena", "Syena’s portfolio")}>
        <a href={home + "#team"}>← {t("Tim Indicara", "Indicara team")}</a>
        <div>
          <a href="#keahlian">{t("Keahlian", "Skills")} </a>
          <a href="#pengalaman">{t("Pengalaman", "Experience")} </a>
        </div>
        <LanguageSwitch />
      </nav>
      <section className={styles.cover}>
        <div className={styles.magic} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className={styles.words}>
          <h1 id="syena-title" tabIndex={-1}>
            Syena
          </h1>
          <p className={styles.role}>{t("Pengajar bahasa Inggris", "English teacher")} </p>
          <p>
            {t(
              "Halo, saya Syena! Di kelas saya, anak-anak mencoba kata baru sambil bermain, mendengarkan dongeng, atau mengobrol tentang hari mereka.",
              "Hi, I’m Syena! My students try new words as they play games, listen to stories, or chat about their day.",
            )}{" "}
          </p>
          <a className={styles.button} href="#pengalaman">
            {t("Lihat pengalaman saya", "See my experience")} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <section id="keahlian" className={styles.skills}>
        <h2>{t("Keahlian", "Skills")} </h2>
        <div>
          <article>
            <h3>{t("Mendongeng dan presentasi", "Storytelling and presenting")} </h3>
            <p>
              {t(
                "Di kelas, saya mendongeng untuk anak-anak. Saat mengikuti pelatihan guru, saya juga berlatih menyampaikan ide lewat presentasi langsung dan video.",
                "I tell stories in my classroom. During teacher training I also practised presenting my ideas in person and on video.",
              )}{" "}
            </p>
          </article>
          <article>
            <h3>{t("Membuat bahan belajar", "Creating learning materials")} </h3>
            <p>
              {t(
                "Kadang saya membuat buku latihan membaca, kadang saya mengubah latihan kosakata jadi permainan. Saya pilih sesuai usia anak dan apa yang sedang mereka pelajari.",
                "Sometimes I make reading workbooks, sometimes I turn vocabulary drills into games. I choose activities that fit the children’s ages and what they’re learning.",
              )}{" "}
            </p>
          </article>
          <article>
            <h3>{t("Bahasa yang saya pelajari", "Languages I study")} </h3>
            <p>
              {t(
                "Bahasa Inggris saya sudah di tingkat lanjut. Untuk bahasa Mandarin dan Jepang, saya masih belajar dari dasar.",
                "I speak advanced English and am learning the basics of Mandarin and Japanese.",
              )}{" "}
            </p>
          </article>
        </div>
      </section>
      <section id="pengalaman" className={styles.history}>
        <h2>{t("Pengalaman", "Experience")} </h2>
        <ol>
          {experience.map(([year, role, place, detail], i) => (
            <li key={i}>
              <span>{year}</span>
              <div>
                <h3>{role}</h3>
                <strong>{place}</strong>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <div className={styles.end} id="penutup">
        <p>
          {t(
            "Sarjana Pendidikan Bahasa Inggris, Universitas Brawijaya (2021–2025)",
            "Bachelor’s degree in English Language Education, Universitas Brawijaya (2021–2025)",
          )}{" "}
        </p>
        <a className={styles.button} href={home + "#contact"}>
          {t("Yuk, ngobrol dengan tim Indicara", "Talk to the Indicara team")}{" "}
        </a>
      </div>
    </div>
  );
}
