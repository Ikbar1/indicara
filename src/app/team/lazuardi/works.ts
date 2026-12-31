export const home = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/";
export const art = (file: string) => home + "work/lazuardi/" + file + ".webp";
export const email = "mailto:lazuardi.dimas21@gmail.com";

type Copy = [string, string];
type Project = {
  name: string;
  englishName?: string;
  kind: Copy;
  about: Copy;
  files: string[];
};

export const projects: Project[] = [
  {
    name: "Hoops Coffee",
    kind: ["Identitas visual & media sosial", "Visual identity & social media"],
    about: [
      "Dari menu di kedai sampai unggahan Instagram, saya memakai warna kuning, pola kotak, dan karakter kecil untuk membedakan tiap rasa.",
      "From the café menu to Instagram posts, I used yellow, checkerboard patterns and little characters to give each flavour its own identity.",
    ],
    files: [
      "hoops-0",
      "hoops-4",
      "hoops-5",
      "hoops-1",
      "hoops-2",
      "hoops-3",
      "hoops-6",
      "matcha-0",
      "bean-0",
      "lemon-0",
    ],
  },
  {
    name: "Eksperimen",
    englishName: "Experiments",
    kind: ["Proyek latihan · Poster & stiker", "Personal studies · Posters & stickers"],
    about: [
      "Ruang saya untuk mencoba hal baru, dari huruf bergaya komik sampai stiker buah dan poster dengan satu warna dominan.",
      "A space to try new things, from comic lettering and fruit stickers to a poster built around a single colour.",
    ],
    files: ["studio-1", "studio-0", "studio-2"],
  },
  {
    name: "IMAGE UPI",
    kind: ["Poster acara & media sosial", "Event posters & social media"],
    about: [
      "Poster untuk menyambut mahasiswa baru, kompetisi, dan rangkaian konten tentang kegiatan mahasiswa Manajemen UPI.",
      "Welcome posters, competition graphics and a series of posts about student activities at UPI’s Management department.",
    ],
    files: ["upi-1", "upi-0", "upi-2", "upi-3"],
  },
  {
    name: "Aneka Sandang",
    kind: ["Promosi ritel", "Retail promotions"],
    about: [
      "Satu program penukaran poin, tiga format. Saya menata ulang informasi hadiah dan cara menukarnya untuk poster, story, dan spanduk toko.",
      "One loyalty programme in three formats. I rearranged the rewards and redemption details for a poster, a story and an in-store banner.",
    ],
    files: ["sandang-0", "sandang-1", "sandang-2"],
  },
  {
    name: "Manajemen UPI",
    kind: ["Publikasi kampus", "Campus communications"],
    about: [
      "Dua suasana untuk komunitas kampus yang sama. Undangan reuni dengan aksen emas dan pengumuman tiket acara yang penuh warna.",
      "Two moods for the same campus community. A reunion invitation with gold accents and a colourful ticket announcement.",
    ],
    files: ["upi-4", "upi-5"],
  },
  {
    name: "RS UMMI",
    kind: ["Informasi layanan & media sosial", "Patient information & social media"],
    about: [
      "Untuk materi rumah sakit, saya menyusun judul, foto, dan informasi layanan agar pembaca bisa menemukan hal yang mereka cari dengan cepat.",
      "For hospital communications, I arranged headlines, photos and service information so readers could quickly find what they needed.",
    ],
    files: ["ummi-0", "ummi-1", "ummi-2", "ummi-3", "ummi-4"],
  },
  {
    name: "Manifest",
    kind: ["Majalah digital & publikasi IMAGE", "Digital magazine & IMAGE publications"],
    about: [
      "Dari sampul majalah hingga halaman rubrik, saya mengatur ritme baca lewat ukuran judul, kolom teks, dan ruang untuk foto kegiatan mahasiswa.",
      "From magazine covers to feature spreads, I used headline sizes, columns and student photography to set the pace of each page.",
    ],
    files: ["manifest-0", "manifest-1", "manifest-2", "manifest-3", "manifest-4"],
  },
];

export const experience: { title: string; time: Copy; description: Copy }[] = [
  {
    title: "Freelance",
    time: ["Jun 2024 – sekarang", "Jun 2024 – present"],
    description: [
      "Saya sudah mengerjakan lebih dari 50 proyek desain, mulai dari brosur dan poster sampai konten media sosial.",
      "I’ve completed over 50 design projects, from brochures and posters to social media content.",
    ],
  },
  {
    title: "RS UMMI",
    time: ["Nov 2025 – Mei 2026", "Nov 2025 – May 2026"],
    description: [
      "Saat magang di tim pemasaran, saya membuat lebih dari 80 materi visual, mendokumentasikan acara, dan menyusun laporan pemasaran.",
      "As a marketing intern, I created over 80 visual assets, covered events and prepared marketing reports.",
    ],
  },
  {
    title: "Manifest",
    time: ["Mei 2022 – Mei 2024", "May 2022 – May 2024"],
    description: [
      "Sebagai editor senior, saya ikut menerbitkan lebih dari 30 edisi majalah digital dan berkolaborasi dengan tim editorial organisasi lain.",
      "As senior editor, I helped publish over 30 digital magazine issues and collaborated with other editorial teams.",
    ],
  },
  {
    title: "IMAGE UPI",
    time: ["2022 – 2024", "2022 – 2024"],
    description: [
      "Saya mengoordinasikan tim multimedia, mengelola desain proposal sponsor, dan ikut mengisi akun Instagram IMAGE serta Manajemen UPI.",
      "I coordinated multimedia work, led sponsorship proposal design and created posts for IMAGE and UPI Management.",
    ],
  },
  {
    title: "HappoHappySoap",
    time: ["Feb – Jun 2022", "Feb – Jun 2022"],
    description: [
      "Saya menyusun kalender konten dan menyiapkan kampanye bersama tim penjualan dan pemasaran.",
      "I planned social content and developed campaigns with the sales and marketing teams.",
    ],
  },
];
