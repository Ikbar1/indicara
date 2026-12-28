"use client";
import { useLanguage } from "./language";
import { Icon } from "./icons";

const people = {
  ikbar: {
    name: "Ikbar",
    id: [
      "Software, video AI & transkripsi",
      "Saya membantu menerjemahkan cara kerja tim menjadi website dan aplikasi. Untuk kebutuhan konten, saya juga membuat dan menyunting video dengan AI serta mengubah rekaman menjadi transkrip.",
      "Website dan aplikasi sesuai alur kerja usaha",
      "Pembuatan video dan penyuntingan berbantuan AI",
      "Transkripsi wawancara dan materi belajar",
    ],
    en: [
      "Software, AI video & transcription",
      "I turn team workflows into websites and apps. I also create and edit videos with AI and turn recordings into transcripts.",
      "Custom websites and apps for business workflows",
      "AI video creation and editing",
      "Interview and learning material transcription",
    ],
  },
  akhnaf: {
    name: "Akhnaf",
    id: [
      "Bahasa Jepang",
      "Untuk teks bahasa Jepang, saya membantu menyesuaikan pilihan kata dengan konteks dan pembacanya. Ceritakan siapa yang akan membacanya dan kesan yang ingin disampaikan.",
      "Penerjemahan teks bahasa Jepang",
      "Penyesuaian nada dan pilihan kata",
    ],
    en: [
      "Japanese language",
      "I help adapt Japanese wording to the context and intended reader. Tell me who will read your text and how you want it to sound.",
      "Japanese translation",
      "Tone and wording review",
    ],
  },
  edwar: {
    name: "Edwar",
    id: [
      "Farmasi & sistem kesehatan",
      "Sebagai apoteker, saya membantu memetakan kebutuhan kerja di fasilitas kesehatan. Saya bisa membahas alur kerja dengan tim apotek, puskesmas, atau rumah sakit sebelum sistem dirancang.",
      "Pemetaan alur pelayanan kefarmasian",
      "Perencanaan fitur stok obat dan laporan bersama tim pengembang",
    ],
    en: [
      "Pharmacy & healthcare systems",
      "As a pharmacist, I help identify what healthcare teams need. I can work with pharmacy, community health centre, or hospital staff to map their processes before designing a system.",
      "Pharmacy workflow mapping",
      "Planning inventory and reporting features with the development team",
    ],
  },
  adiyat: {
    name: "Adiyat",
    id: [
      "Kripto, Web3 & blockchain",
      "Saya membantu membahas ide aplikasi Web3, dari cara pengguna menghubungkan dompet kripto hingga alur transaksi yang ingin dicoba di jaringan uji.",
      "Konsep aplikasi berbasis blockchain",
      "Perencanaan koneksi dompet dan simulasi transaksi",
    ],
    en: [
      "Crypto, Web3 & blockchain",
      "I help explore Web3 app ideas, from connecting a crypto wallet to mapping the transactions you want to try on a test network.",
      "Blockchain application concepts",
      "Wallet integration planning and transaction simulations",
    ],
  },
};
export default function Profile({ person }: { person: keyof typeof people }) {
  const { lang, t } = useLanguage();
  const { name } = people[person];
  const [role, description, ...skills] = people[person][lang];
  const home = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/";
  return (
    <div className="studio">
      <article className="wrap bio">
        <a className="under" href={home + "#team"}>
          ← {t("Tim Indicara", "Meet the team")}
        </a>
        <h1>
          {name}
          <span>.</span>
        </h1>
        <h2>{role}</h2>
        <p className="lead">{description}</p>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>
              <Icon name="check" />
              {skill}
            </li>
          ))}
        </ul>
        <div className="actions">
          <a href={home + "#contact"} className="pill primary">
            {t("Hubungi tim", "Contact the team")} <Icon name="mail" />
          </a>
          {person === "ikbar" && (
            <a href="https://ikbar1.github.io/" className="pill outline-btn">
              {t("Portofolio Ikbar", "Ikbar’s portfolio")} <Icon name="up" />
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
