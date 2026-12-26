"use client";

import Image from "next/image";
import { useState } from "react";

const work = [
  {
    name: "Ranusa Energy", type: "Website interaktif", image: "ranusa-energy.jpg",
    tech: "React · Framer Motion",
    copy: "Ilustrasi turbin angin dan panel surya menyambut pengunjung. Animasi mengikuti gerakan gulir saat mereka menjelajahi solusi energi terbarukan dan proyek Ranusa.",
  },
  {
    name: "MyEnergy", type: "Aplikasi web", image: "myenergy.png",
    tech: "SvelteKit · NestJS",
    copy: "Pengguna bisa merencanakan pemasangan panel surya di rumah, mencari lokasi pengisian kendaraan listrik, dan mengakses layanan perawatan dalam satu aplikasi.",
  },
  {
    name: "Al Amanah Al Islami", type: "Website pesantren", image: "pondok-preview.jpg",
    tech: "Laravel · Custom CMS",
    copy: "Staf pondok dapat menulis dan menerbitkan berita lewat CMS khusus. Orang tua bisa melihat lingkungan pondok, program pendidikan, dan informasi pendaftaran.",
  },
  {
    name: "Al Amanah Al Khoeriyah", type: "Website yayasan", image: "yayasan-preview.jpg",
    tech: "Laravel · Custom CMS",
    copy: "Tim yayasan mengelola artikel dan dokumentasi kegiatan lewat CMS khusus yang mendukung bahasa Indonesia, Inggris, dan Arab, termasuk tata letak dari kanan ke kiri.",
  },
  {
    name: "Ranusa Automation", type: "Website perusahaan", image: "ranusa.png",
    tech: "WordPress",
    copy: "Calon pelanggan dapat menelusuri produk otomasi, mengenal layanan perusahaan, lalu menghubungi tim untuk bertanya tentang kebutuhan teknis.",
  },
  {
    name: "VoST", type: "Aplikasi olahraga", image: "VoST.jpg",
    tech: "Flutter · SQLite",
    copy: "Pencatat pertandingan voli bisa memperbarui skor, mengatur susunan pemain, lalu mengekspor hasil pertandingan ke PDF dan Excel.",
  },
];

export default function Showcase() {
  const [index, select] = useState(0);
  const project = work[index];
  return (
    <figure id="gallery" className="show" aria-label="Galeri karya anggota tim">
      <div className="screen">
        <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/work/${project.image}`}
          alt={`Tampilan ${project.type} ${project.name}`} width={1440} height={960}
          className={project.image === "VoST.jpg" || project.image === "myenergy.png" ? "volley" : ""} loading="eager" />
      </div>
      <figcaption>
        <div aria-live="polite">
          <strong>{project.name}</strong>
          <span>{project.type} · {project.tech}</span>
        </div>
        <div className="arrows">
          <span>{index + 1} / {work.length}</span>
          <button aria-label="Karya sebelumnya" onClick={() => select((index + work.length - 1) % work.length)}>←</button>
          <button aria-label="Karya berikutnya" onClick={() => select((index + 1) % work.length)}>→</button>
        </div>
      </figcaption>
      <p aria-live="polite">{project.copy}</p>
    </figure>
  );
}
