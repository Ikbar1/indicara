// Keep these indices stable for existing shared URLs and local checklists.
export const services = [
  {
    icon: "screen",
    id: {
      name: "Website profil",
      title: "Memperkenalkan usaha atau organisasi",
      description:
        "Bantu calon klien mengenal tim, melihat hasil kerja, dan menemukan cara menghubungi Anda.",
      base: ["Profil & layanan", "Galeri karya", "Kontak & lokasi"],
      extras: ["Kelola berita sendiri", "Beberapa bahasa", "Formulir konsultasi"],
      checklist: [
        "Tulis pengantar singkat dan daftar layanan",
        "Pilih foto atau tiga karya terbaik",
        "Tentukan kontak yang akan menerima pertanyaan",
      ],
      tasks: [
        "Pilih penulis dan siapkan satu contoh berita",
        "Pilih bahasa dan siapa yang memeriksa terjemahan",
        "Tulis pertanyaan yang perlu dijawab calon klien",
      ],
    },
    en: {
      name: "Company website",
      title: "Introduce a business or organisation",
      description:
        "Show visitors what you do, share examples of your work, and make it easy to get in touch.",
      base: ["About and services", "Portfolio", "Contact and location"],
      extras: ["News editor", "Multiple languages", "Enquiry form"],
      checklist: [
        "Write a short introduction and list your services",
        "Pick photos or three projects",
        "Choose a contact person",
      ],
      tasks: [
        "Choose an editor and prepare one sample article",
        "Choose languages and reviewers",
        "List the questions for prospective clients",
      ],
    },
  },
  {
    icon: "bag",
    id: {
      name: "Katalog produk",
      title: "Menampilkan produk dan menerima pesanan",
      description:
        "Pelanggan bisa membandingkan produk, memilih varian, lalu mengirim pesan ke WhatsApp Anda.",
      base: ["Daftar produk", "Detail & harga", "Pesan lewat WhatsApp"],
      extras: ["Pencarian & filter", "Kelola stok", "Pembayaran online"],
      checklist: [
        "Siapkan foto dan harga beberapa produk",
        "Catat pilihan ukuran, warna, atau varian",
        "Tentukan alur pesanan sampai pengiriman",
      ],
      tasks: [
        "Kelompokkan produk berdasarkan kategori dan varian",
        "Siapkan contoh catatan stok masuk dan keluar",
        "Pilih metode pembayaran yang dibutuhkan pelanggan",
      ],
    },
    en: {
      name: "Product catalogue",
      title: "Show products and take orders",
      description: "Help customers compare products, select variants, and place orders via WhatsApp.",
      base: ["Product list", "Details and pricing", "WhatsApp orders"],
      extras: ["Search and filters", "Inventory tracking", "Online payments"],
      checklist: [
        "Gather product photos and prices",
        "List sizes, colours, and variants",
        "Outline ordering and delivery",
      ],
      tasks: [
        "Group products into categories and variants",
        "Prepare a sample stock record",
        "Choose payment methods",
      ],
    },
  },
  {
    icon: "school",
    id: {
      name: "Portal sekolah",
      title: "Memudahkan informasi dan pendaftaran",
      description:
        "Orang tua bisa menemukan program, jadwal, dan syarat pendaftaran. Staf sekolah bisa memperbarui berita sendiri.",
      base: ["Profil & program", "Panduan pendaftaran", "Pengelola berita"],
      extras: ["Pendaftaran online", "Galeri kegiatan", "Beberapa bahasa"],
      checklist: [
        "Kumpulkan profil dan program sekolah",
        "Catat jadwal, syarat, dan kontak pendaftaran",
        "Tentukan staf yang mengelola informasi",
      ],
      tasks: [
        "Siapkan formulir kosong dan urutan seleksi",
        "Pilih foto kegiatan yang boleh dipublikasikan",
        "Pilih bahasa dan siapa yang memeriksa terjemahan",
      ],
    },
    en: {
      name: "School portal",
      title: "Share school information and enrolment details",
      description:
        "Parents can find programmes, dates, and admission requirements. Staff can publish updates themselves.",
      base: ["School profile and programmes", "Admissions guide", "News editor"],
      extras: ["Online enrolment", "Activity gallery", "Multiple languages"],
      checklist: [
        "Collect the school profile and programme list",
        "List enrolment dates, requirements, and contacts",
        "Choose staff to manage content",
      ],
      tasks: [
        "Prepare a blank application form and selection steps",
        "Select approved photos",
        "Choose languages and reviewers",
      ],
    },
  },
  {
    icon: "app",
    id: {
      name: "Aplikasi & sistem khusus",
      title: "Merapikan pekerjaan rutin tim",
      description:
        "Kami buat website atau aplikasi mobile sesuai cara kerja UMKM dan perusahaan, dari transaksi hingga laporan harian.",
      base: ["Akses pengguna", "Pencatatan data", "Ringkasan aktivitas"],
      extras: ["Ekspor PDF atau Excel", "Mode tanpa internet", "Notifikasi otomatis"],
      checklist: [
        "Ceritakan alur kerja dari awal sampai akhir",
        "Siapkan contoh formulir tanpa data pribadi",
        "Tentukan peran pengguna dan contoh laporan",
      ],
      tasks: [
        "Tentukan kolom, periode, dan format laporan",
        "Tandai pekerjaan yang harus bisa dilakukan saat offline",
        "Catat kapan dan siapa yang perlu menerima pengingat",
      ],
    },
    en: {
      name: "Custom apps & systems",
      title: "Simplify routine work",
      description:
        "Replace manual records with a custom web or mobile app for transactions, stock, and daily reporting.",
      base: ["User accounts", "Data entry", "Activity overview"],
      extras: ["PDF or Excel export", "Offline access", "Automatic notifications"],
      checklist: [
        "Describe your workflow from start to finish",
        "Prepare a blank form without personal information",
        "Define user roles and sample reports",
      ],
      tasks: [
        "Choose report columns, dates, and format",
        "Identify tasks that must work offline",
        "Specify when and who to notify",
      ],
    },
  },
  {
    icon: "design",
    id: {
      name: "Desain & dokumen",
      title: "Membuat poster, slide, atau surat",
      description: "Pesan satu poster, rapikan presentasi PowerPoint, atau siapkan surat resmi dan proposal.",
      base: ["Tata letak", "Penyuntingan teks", "File siap pakai"],
      extras: ["Versi cetak", "Format media sosial", "File yang bisa diedit"],
      checklist: [
        "Tentukan jenis dokumen dan jumlah halaman",
        "Siapkan isi, foto, dan logo jika ada",
        "Kirim contoh gaya yang disukai",
      ],
      tasks: [
        "Catat ukuran kertas dan kebutuhan cetak",
        "Pilih kanal dan ukuran unggahan",
        "Pilih format seperti PPTX, DOCX, atau Canva",
      ],
    },
    en: {
      name: "Design & documents",
      title: "Create a poster, slide deck, or letter",
      description:
        "Order a single poster, polish a PowerPoint presentation, or prepare formal letters and proposals.",
      base: ["Layout", "Copy editing", "Ready-to-use file"],
      extras: ["Print version", "Social media sizes", "Editable source file"],
      checklist: [
        "Choose a document type and page count",
        "Gather text, images, and any logos",
        "Share style references",
      ],
      tasks: [
        "Specify print size and requirements",
        "Choose platforms and post sizes",
        "Pick PPTX, DOCX, Canva, or another format",
      ],
    },
  },
  {
    icon: "language",
    id: {
      name: "Penerjemahan & transkripsi",
      title: "Menerjemahkan teks atau menyalin rekaman",
      description:
        "Terjemahkan dokumen dalam bahasa Indonesia, Inggris, atau Jepang. Rekaman wawancara juga bisa kami ubah menjadi teks.",
      base: ["Pemeriksaan materi", "Terjemahan atau transkrip", "Pengecekan istilah"],
      extras: ["Penanda waktu", "Identitas pembicara", "Teks dua bahasa"],
      checklist: [
        "Pilih bahasa asal dan hasil yang diinginkan",
        "Catat jumlah kata atau durasi rekaman",
        "Siapkan contoh materi yang boleh dibagikan",
      ],
      tasks: [
        "Pilih jarak antarpenanda waktu",
        "Tentukan nama atau inisial pembicara",
        "Pilih format berdampingan atau terpisah",
      ],
    },
    en: {
      name: "Translation & transcription",
      title: "Translate text or transcribe audio",
      description:
        "Translate documents between Indonesian, English, and Japanese, or turn recorded interviews into readable transcripts.",
      base: ["Material review", "Translation or transcript", "Terminology check"],
      extras: ["Timestamps", "Speaker labels", "Bilingual layout"],
      checklist: [
        "Choose source and target languages",
        "Note word count or audio length",
        "Prepare a sample you have permission to share",
      ],
      tasks: [
        "Choose the timestamp interval",
        "Choose names or initials for each speaker",
        "Choose side-by-side or separate files",
      ],
    },
  },
  {
    icon: "school",
    id: {
      name: "Belajar, tugas & skripsi",
      title: "Mencari tutor atau pendamping tugas",
      description:
        "Belajar bahasa Inggris, bahas soal yang sulit, atau minta masukan untuk struktur, bahasa, dan format skripsi Anda.",
      base: ["Diskusi tujuan", "Pembahasan materi", "Umpan balik"],
      extras: ["Latihan tambahan", "Penyuntingan naskah", "Simulasi presentasi"],
      checklist: [
        "Catat topik yang ingin dibahas",
        "Siapkan soal, pedoman, atau draf Anda",
        "Pilih jadwal dan target belajar",
      ],
      tasks: [
        "Tunjukkan contoh soal yang masih sulit",
        "Sertakan panduan penulisan kampus",
        "Catat durasi presentasi dan siapkan slide",
      ],
    },
    en: {
      name: "Tutoring & academic support",
      title: "Find a tutor or get assignment feedback",
      description:
        "Practise English, work through a tough question, or get feedback on your thesis structure, language, and formatting.",
      base: ["Goal setting", "Guided review", "Feedback"],
      extras: ["Extra exercises", "Manuscript editing", "Presentation rehearsal"],
      checklist: [
        "List topics you want to cover",
        "Prepare your questions, guidelines, or draft",
        "Choose a schedule and learning goal",
      ],
      tasks: [
        "Bring examples of difficult questions",
        "Include your university’s style guidelines",
        "Prepare slides and note the time limit",
      ],
    },
  },
  {
    icon: "video",
    id: {
      name: "Video & editing AI",
      title: "Membuat atau menyunting video",
      description:
        "Mulai dari video promosi singkat sampai materi belajar, kami bantu dari ide, pembuatan visual AI, hingga penyuntingan.",
      base: ["Konsep video", "Penyuntingan", "Video siap tayang"],
      extras: ["Takarir", "Narasi suara", "Visual generatif"],
      checklist: [
        "Tentukan pesan dan calon penonton",
        "Pilih durasi dan platform tayang",
        "Siapkan materi yang boleh digunakan",
      ],
      tasks: [
        "Tentukan bahasa takarir",
        "Pilih gaya dan bahasa narasi",
        "Siapkan contoh suasana dan gaya visual",
      ],
    },
    en: {
      name: "AI video & editing",
      title: "Create or edit a video",
      description: "From short promos to lessons, we can help with concepts, AI visuals, and editing.",
      base: ["Video concept", "Editing", "Finished video"],
      extras: ["Subtitles", "Voice-over", "AI-generated visuals"],
      checklist: [
        "Define the message and audience",
        "Choose a length and platform",
        "Gather material cleared for use",
      ],
      tasks: [
        "Choose subtitle languages",
        "Choose a tone and narration language",
        "Share visual style references",
      ],
    },
  },
  {
    icon: "marketing",
    id: {
      name: "Pemasaran digital",
      title: "Merencanakan promosi dan konten",
      description:
        "Susun kalender konten, materi media sosial, dan kampanye yang sesuai dengan audiens dan anggaran usaha Anda.",
      base: ["Tujuan kampanye", "Profil audiens", "Rencana konten"],
      extras: ["Desain unggahan", "Teks promosi", "Rencana iklan"],
      checklist: [
        "Ceritakan produk dan target pelanggan",
        "Tentukan kanal yang ingin digunakan",
        "Tentukan periode dan sasaran promosi",
      ],
      tasks: [
        "Pilih ukuran dan jumlah desain",
        "Catat manfaat produk dan cara memesan",
        "Tentukan batas anggaran iklan",
      ],
    },
    en: {
      name: "Digital marketing",
      title: "Plan a campaign or social content",
      description: "Build a content calendar and campaign around your customers and budget.",
      base: ["Campaign goals", "Audience profile", "Content plan"],
      extras: ["Post designs", "Promotional copy", "Ad planning"],
      checklist: [
        "Describe your product and customers",
        "Choose your channels",
        "Set campaign dates and goals",
      ],
      tasks: [
        "Choose sizes and number of designs",
        "List benefits and ordering instructions",
        "Set an advertising budget",
      ],
    },
  },
  {
    icon: "health",
    id: {
      name: "Sistem layanan kesehatan",
      title: "Menata alur kerja fasilitas kesehatan",
      description:
        "Untuk apotek, klinik, puskesmas, dan rumah sakit yang ingin mengelola antrean, stok obat, atau laporan dalam satu sistem.",
      base: ["Pemetaan alur kerja", "Hak akses staf", "Pencatatan aktivitas"],
      extras: ["Stok obat", "Antrean pasien", "Laporan unit"],
      checklist: [
        "Pilih alur yang ingin diperbaiki",
        "Siapkan formulir kosong tanpa data pasien",
        "Tentukan peran staf dan batas akses",
      ],
      tasks: [
        "Catat satuan dan aturan kedaluwarsa",
        "Jelaskan tahapan antrean",
        "Siapkan contoh laporan berisi data simulasi",
      ],
    },
    en: {
      name: "Healthcare systems",
      title: "Improve healthcare workflows",
      description:
        "Plan a system for queues, pharmacy inventory, or reports at a pharmacy, clinic, community health centre, or hospital.",
      base: ["Workflow mapping", "Staff permissions", "Activity logs"],
      extras: ["Medicine inventory", "Patient queues", "Department reports"],
      checklist: [
        "Choose a workflow to improve",
        "Prepare blank forms without patient data",
        "Define staff roles and access limits",
      ],
      tasks: [
        "List units and expiry rules",
        "Outline each stage of the queue",
        "Prepare sample reports with fictional data",
      ],
    },
  },
  {
    icon: "chain",
    id: {
      name: "Web3 & blockchain",
      title: "Merancang prototipe Web3",
      description:
        "Bahas ide aplikasi blockchain, integrasi dompet kripto, dan prototipe transaksi di jaringan uji.",
      base: ["Diskusi kegunaan", "Alur pengguna", "Prototipe"],
      extras: ["Koneksi dompet", "Simulasi transaksi", "Dasbor aktivitas"],
      checklist: [
        "Jelaskan fungsi yang ingin diuji",
        "Pilih jaringan uji bila sudah ada",
        "Siapkan contoh skenario penggunaan",
      ],
      tasks: [
        "Sebutkan jenis dompet tanpa membagikan kunci pribadi",
        "Pilih alur transaksi dengan aset uji",
        "Pilih metrik untuk ditampilkan",
      ],
    },
    en: {
      name: "Web3 & blockchain",
      title: "Plan a Web3 prototype",
      description:
        "Explore blockchain apps, crypto wallet integration, and transaction prototypes on a test network.",
      base: ["Use case review", "User flow", "Prototype"],
      extras: ["Wallet connection", "Transaction simulation", "Activity dashboard"],
      checklist: [
        "Define what the prototype should test",
        "Choose a test network if known",
        "Describe sample use cases",
      ],
      tasks: [
        "Specify wallet types without sharing private keys",
        "Choose a sample transaction using test assets",
        "Choose metrics to display",
      ],
    },
  },
] as const;
export const groups = [
  [4, 7, 8],
  [5, 6],
  [0, 1, 2, 3],
  [9, 10],
] as const;
export const categories = {
  id: ["Kreatif & media", "Bahasa & belajar", "Website & aplikasi", "Sistem khusus"],
  en: ["Creative & media", "Language & learning", "Websites & apps", "Specialised systems"],
};
