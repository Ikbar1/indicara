import type { Metadata } from "next";
import Link from "next/link";
import styles from "./garden.module.css";
import ScrollReveal from "./ScrollReveal";
import Storybook from "./Storybook";

export const metadata: Metadata = {
  title: "Syena | Pendidikan Bahasa Inggris & Storytelling | Indicara",
  description: "Kenali pengalaman Syena merancang permainan kosakata, mengajar bahasa Inggris, dan menyusun materi literasi untuk anak hingga remaja.",
};

const experience = [
  ["Maret 2026 – sekarang", "Tutor bahasa Indonesia dan bahasa Inggris", "Vincular", "Di kelas online, saya membantu pelajar dari berbagai negara, terutama penutur bahasa Jepang, mulai belajar bahasa Indonesia dan bahasa Inggris."],
  ["2026", "Guru prasekolah dan TK", "Kinderfield", "Di empat kelas prasekolah yang saya ajar, anak-anak belajar mengenal huruf dan angka sambil bermain, menggambar, dan membuat prakarya. Setiap minggu saya mencatat perkembangan mereka untuk dibagikan kepada orang tua."],
  ["2026", "Tim perencanaan kegiatan belajar", "Banda Neira Youth Summit", "Saat ikut merancang kegiatan, saya mengusulkan dua permainan. Lewat Hunter x Princess, anak-anak bisa berlatih kosakata. Untuk latihan berkenalan dalam bahasa Inggris, saya mengusulkan roda putar."],
  ["2024", "Magang mengajar bahasa Inggris", "SMAN 4 Malang", "Selama dua bulan saya mengajar bahasa Inggris di kelas X. Saya juga menyiapkan materi dan menyusun soal untuk melihat sejauh mana siswa memahami pelajaran."],
  ["6 bulan", "Pengajar anak usia dini", "MSIB Kampus Merdeka", "Saya mengajak anak-anak belajar bahasa Inggris lewat dongeng, permainan, dan seni. Dari cerita yang kami baca, kami juga belajar tentang sikap baik sehari-hari."],
  ["2023", "Relawan pengajar", "KKN di SMP negeri", "Selama dua bulan saya mengajar bahasa Inggris di SMP. Saya memilih contoh dari keseharian siswa supaya mereka lebih mudah menghubungkan kata baru dengan hal yang sudah mereka kenal."],
];

export default function SyenaPage() {
  return (
    <div className={styles.garden}>
      <ScrollReveal />
      <Storybook />
      <nav aria-label="Portofolio Syena">
        <Link href="/#team">← Tim Indicara</Link>
        <div><a href="#keahlian">Keahlian</a><a href="#pengalaman">Pengalaman</a></div>
      </nav>
      <section className={styles.cover}>
        <div className={styles.magic} aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
        <div className={styles.words}>
          <h1 id="syena-title" tabIndex={-1}>Syena</h1>
          <p className={styles.role}>Pengajar bahasa Inggris</p>
          <p>Halo, saya Syena! Di kelas saya, anak-anak mencoba kata baru sambil bermain, mendengarkan dongeng, atau mengobrol tentang hari mereka.</p>
          <a className={styles.button} href="#pengalaman">Lihat pengalaman saya <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section id="keahlian" className={styles.skills}>
        <h2>Keahlian</h2>
        <div>
          <article><h3>Mendongeng dan presentasi</h3><p>Di kelas, saya mendongeng untuk anak-anak. Saat mengikuti pelatihan guru, saya juga berlatih menyampaikan ide lewat presentasi langsung dan video.</p></article>
          <article><h3>Membuat bahan belajar</h3><p>Kadang saya membuat buku latihan membaca, kadang saya mengubah latihan kosakata jadi permainan. Saya pilih sesuai usia anak dan apa yang sedang mereka pelajari.</p></article>
          <article><h3>Bahasa yang saya pelajari</h3><p>Bahasa Inggris saya sudah di tingkat lanjut. Untuk bahasa Mandarin dan Jepang, saya masih belajar dari dasar.</p></article>
        </div>
      </section>
      <section id="pengalaman" className={styles.history}>
        <h2>Pengalaman</h2>
        <ol>
          {experience.map(([year, role, place, detail]) => (
            <li key={place}>
              <span>{year}</span>
              <div><h3>{role}</h3><strong>{place}</strong><p>{detail}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <div className={styles.end} id="penutup">
        <p>Sarjana Pendidikan Bahasa Inggris, Universitas Brawijaya (2021–2025)</p>
        <Link className={styles.button} href="/#contact">Yuk, ngobrol dengan tim Indicara</Link>
      </div>
    </div>
  );
}
