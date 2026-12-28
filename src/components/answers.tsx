"use client";

import Image from "next/image";
import { useState } from "react";
import indi from "./indi.webp";
import { Icon } from "./icons";

import { useLanguage } from "./language";
const questions = [
  [
    "Bisa pesan satu poster atau terjemahan pendek?",
    "Bisa. Kirim isi, ukuran atau jumlah kata, dan kapan Anda membutuhkannya. Kami juga menerima satu presentasi, satu surat, atau satu sesi belajar.",
    "Can I order one poster or a short translation?",
    "Yes. Send the content, dimensions or word count, and your deadline. You can also request a single slide deck, letter, or tutoring session.",
    "kecil minimum satuan desain tugas ppt single small design order",
  ],
  [
    "Berapa biayanya? Bisa disesuaikan dengan anggaran?",
    "Harga kami bersaing dan bisa dibicarakan. Biaya mengikuti jumlah halaman, durasi video atau sesi, tingkat kesulitan, dan tenggat. Beri tahu batas anggaran Anda agar kami bisa menyarankan pilihan yang sesuai sebelum mulai.",
    "How much does it cost? Can we work within my budget?",
    "Our rates are competitive and open to discussion. We base the quote on length, complexity, session or video duration, and deadlines. Share your budget so we can suggest a suitable scope before we start.",
    "harga tarif mahal biaya budget rate affordable pricing prices fee quote",
  ],
  [
    "Berapa lama pengerjaannya?",
    "Beri tahu kami tenggat dan materi yang sudah siap. Waktu untuk satu poster berbeda dengan sistem operasional. Kami konfirmasi jadwal dan waktu revisi sebelum pesanan dimulai.",
    "How long does it take?",
    "Tell us your deadline and what’s ready. A poster and a custom system have different timelines. We’ll confirm delivery and revision dates before starting.",
    "durasi waktu kapan deadline time schedule urgent",
  ],
  [
    "Bisa bantu tugas atau skripsi?",
    "Bisa. Bawa pertanyaan, pedoman kampus, atau draf Anda. Kita bisa membahas konsep, memeriksa alur tulisan, merapikan bahasa dan format, atau berlatih presentasi. Anda tetap menulis dan bertanggung jawab atas karya sendiri.",
    "Do you help with assignments or theses?",
    "Bring your questions, guidelines, or draft. We can explain concepts, review structure, edit language and formatting, and rehearse presentations. You remain the author of your work.",
    "kuliah tugas skripsi belajar les bimbingan tutor academic thesis dissertation homework",
  ],
  [
    "Bahasa apa saja yang tersedia?",
    "Untuk terjemahan, beri tahu kami pasangan bahasa Indonesia, Inggris, atau Jepang yang dibutuhkan. Untuk transkripsi, sertakan durasi rekaman dan apakah Anda memerlukan penanda waktu. Kami juga menyediakan sesi belajar bahasa Inggris.",
    "Which languages do you work with?",
    "For translation, tell us which pair of Indonesian, English, or Japanese you need. For transcripts, include recording length and whether you need timestamps. We also offer English tutoring.",
    "bahasa penerjemahan jepang inggris transkripsi translation transcript english japanese language",
  ],
  [
    "Bisa pesan video AI sekaligus materi promosi?",
    "Bisa. Kita mulai dari pesan utama dan siapa yang ingin dijangkau. Dari situ kita tentukan durasi video, visual AI, desain unggahan, dan jadwal publikasi yang dibutuhkan.",
    "Can you combine AI video and marketing?",
    "Yes. Start with your message and audience. Together we can plan the video length, AI visuals, social post designs, and publishing schedule.",
    "konten editing pemasaran media campaign marketing content ai video",
  ],
  [
    "Untuk UMKM, perlu website atau aplikasi?",
    "Untuk katalog, profil, dan pemesanan lewat WhatsApp, website biasanya cukup. Jika staf perlu mengelola stok, hak akses, atau laporan, kita bisa merancang aplikasi khusus. Kami juga bisa membahas pembaruan website, CMS, domain, dan hosting.",
    "Does my small business need a website or an app?",
    "A website is often enough for a catalogue, company profile, and WhatsApp orders. For stock control, staff permissions, or reports, we can design a custom app. We can also discuss website updates, a CMS, domains, and hosting.",
    "domain hosting cms web aplikasi app toko online umkm bisnis sekolah software site",
  ],
  [
    "Bisa membuat sistem untuk puskesmas atau rumah sakit?",
    "Bisa dibahas mulai dari satu alur, misalnya antrean atau stok obat. Cukup gunakan formulir kosong dan data contoh saat konsultasi. Jangan kirim identitas atau rekam medis pasien.",
    "Can you build systems for clinics or hospitals?",
    "We can start with a single workflow like queues or medicine stock. Bring blank forms and sample data to the discussion. Please leave out patient identifiers and medical records.",
    "kesehatan apotek farmasi klinik health medical clinic hospital pharmacy",
  ],
  [
    "Bisa dibantu menyiapkan presentasi atau surat resmi?",
    "Bisa. Kirim poin utama, tujuan, dan siapa yang akan membaca atau mendengarkan. Jika ada, sertakan format surat atau templat presentasi yang harus diikuti. Samarkan data pribadi pada contoh dokumen.",
    "Can you help with a presentation or formal letter?",
    "Send us the key points, purpose, and audience. If you have a required letter format or slide template, include it with personal details removed.",
    "dokumen ppt powerpoint slide surat proposal letter document presentation",
  ],
  [
    "Sudah punya website, bisa dibantu mengelola isinya?",
    "Kirim tautan dan ceritakan bagian yang ingin Anda ubah. Kita bisa membahas perbaikan tampilan, pengelola konten (CMS) untuk berita atau katalog, dan panduan supaya staf bisa memperbaruinya sendiri.",
    "Can you help me update an existing website?",
    "Send the link and explain what you want to change. We can discuss design updates, a content management system (CMS) for news or products, and a guide for staff who will manage it.",
    "cms admin desain perbaiki kelola wordpress redesign maintenance",
  ],
  [
    "Bagaimana dengan biaya domain dan hosting?",
    "Domain adalah alamat website, sedangkan hosting adalah tempat menjalankannya. Kalau sudah punya, kita cek dulu apakah bisa dipakai. Biaya langganan dan perpanjangan akan kami pisahkan dari biaya pembuatan.",
    "How do you price domains and hosting?",
    "A domain is the address of your site. Hosting is where it runs. We can check whether your current setup works and list any subscriptions or renewals separately from development costs.",
    "domain hosting server langganan renewals annual tahunan",
  ],
  [
    "Apa yang perlu disiapkan untuk prototipe Web3?",
    "Ceritakan fungsi yang ingin dicoba, siapa penggunanya, dan contoh alur transaksi di jaringan uji. Cukup sebutkan jenis dompet. Jangan kirim kata sandi, kunci pribadi, atau frasa pemulihan.",
    "What do I need for a Web3 prototype?",
    "Describe the feature, intended users, and an example transaction on a test network. A wallet type is enough. Never send passwords, private keys, or recovery phrases.",
    "kripto web3 blockchain crypto wallet dompet",
  ],
  [
    "Bagaimana dengan revisi dan serah terima?",
    "Kita sepakati format hasil, jumlah revisi, biaya, dan jadwal di awal. Untuk sistem dan website, kita juga bahas akses pengelola, panduan, biaya langganan, serta pemeliharaan bila diperlukan.",
    "How do revisions and handover work?",
    "We agree on formats, revision rounds, price, and dates up front. For websites and systems we also cover admin access, guides, recurring costs, and optional maintenance.",
    "revisi maintenance dukungan support files delivery revisions",
  ],
  [
    "Bagaimana cara memesan?",
    "Pilih layanan dan susun rencana, lalu buka draf email. Periksa isinya, tambahkan tenggat serta anggaran, dan kirim lewat aplikasi email Anda. Anda juga bisa langsung menulis ke workwithikbar@gmail.com.",
    "How do I place an order?",
    "Choose a service, plan your order, then open the email draft. Review it, add your deadline and budget, and send it in your email app. You can also write directly to workwithikbar@gmail.com.",
    "kontak hubungi email whatsapp konsultasi pesan mulai contact chat start order",
  ],
];
export default function Answers({ compact = false, plan }: { compact?: boolean; plan: () => void }) {
  const { t } = useLanguage();
  const answers = questions.map(([q, a, eq, ea, tags]) => [t(q, eq), t(a, ea), tags]);
  const [query, search] = useState("");
  const words = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(
      (word) =>
        word &&
        !"apa itu saja saya bagaimana yang untuk dan di ya how what can is a do you are and the i to my"
          .split(" ")
          .includes(word),
    );
  const results = answers.filter(([question, , tags]) =>
    words.every((word) => (question + " " + tags).toLowerCase().includes(word)),
  );
  const direct =
    results.length === 0 && words.length > 1
      ? answers.filter(([question, , tags]) =>
          words.some((word) => (question + " " + tags).toLowerCase().includes(word)),
        )
      : results;
  return (
    <div className={compact ? "assistant" : "answers"}>
      {compact && (
        <div className="hello">
          <Image src={indi} alt="" width={90} height={90} />
          <div>
            <h3>{t("Halo, saya Indi!", "Hi, I’m Indi!")}</h3>
            <p>{t("Apa yang ingin Anda tanyakan?", "What would you like to know?")}</p>
          </div>
        </div>
      )}
      <label className="search">
        <Icon name="search" />
        <input
          type="search"
          aria-label={t("Cari pertanyaan", "Search questions")}
          placeholder={t("Cari biaya, desain, terjemahan…", "Search prices, design, translation…")}
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      {direct.map(([q, a]) => (
        <details name={compact ? "indi" : "faq"} key={q}>
          <summary>
            {q}
            <Icon name="plus" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
      {!direct.length && (
        <p>
          {t("Topik itu belum ada di sini.", "No matching topics.")}{" "}
          <a href="mailto:workwithikbar@gmail.com">{t("Tanyakan langsung ke Ikbar", "Ask Ikbar directly")}</a>
          .
        </p>
      )}
      {compact && (
        <div className="actions">
          <button className="pill primary" onClick={plan}>
            <Icon name="plan" />
            {t("Rancang pesanan", "Plan my order")}
          </button>
          <a href="mailto:workwithikbar@gmail.com">Email Ikbar</a>
        </div>
      )}
    </div>
  );
}
