"use client";
import { useLanguage } from "@/components/language";

import Image from "next/image";
import Panel from "./panel";
import { Icon } from "./icons";
import { useRef, useState } from "react";

const portfolio = [
  {
    name: "Ranusa Energy",
    type: "Website interaktif",
    image: "ranusa-energy.jpg",
    enType: "Interactive website",
    enCopy:
      "As visitors scroll past animated turbines and solar panels, they discover Ranusa’s renewable energy solutions and projects.",
    tech: "React · Framer Motion",
    copy: "Ilustrasi turbin angin dan panel surya menyambut pengunjung. Animasi mengikuti gerakan gulir saat mereka menjelajahi solusi energi terbarukan dan proyek Ranusa.",
  },
  {
    name: "MyEnergy",
    type: "Aplikasi web",
    image: "myenergy.png",
    enType: "Web app",
    enCopy:
      "Users can plan rooftop solar installations, locate EV charging stations, and arrange maintenance in one app.",
    tech: "SvelteKit · NestJS",
    copy: "Pengguna bisa merencanakan pemasangan panel surya di rumah, mencari lokasi pengisian kendaraan listrik, dan mengakses layanan perawatan dalam satu aplikasi.",
  },
  {
    name: "Al Amanah Al Islami",
    type: "Website pesantren",
    image: "pondok-preview.jpg",
    enType: "Boarding school website",
    enCopy:
      "Staff publish news with a custom CMS. Parents can explore the campus, education programmes, and admissions process.",
    tech: "Laravel · Custom CMS",
    copy: "Staf pondok dapat menulis dan menerbitkan berita lewat CMS khusus. Orang tua bisa melihat lingkungan pondok, program pendidikan, dan informasi pendaftaran.",
  },
  {
    name: "Al Amanah Al Khoeriyah",
    type: "Website yayasan",
    image: "yayasan-preview.jpg",
    enType: "Foundation website",
    enCopy:
      "A custom CMS lets the foundation share stories and event photos in Indonesian, English, and Arabic, including right-to-left layouts.",
    tech: "Laravel · Custom CMS",
    copy: "Tim yayasan mengelola artikel dan dokumentasi kegiatan lewat CMS khusus yang mendukung bahasa Indonesia, Inggris, dan Arab, termasuk tata letak dari kanan ke kiri.",
  },
  {
    name: "Ranusa Automation",
    type: "Website perusahaan",
    image: "ranusa.png",
    enType: "Company website",
    enCopy:
      "Customers can browse automation products, learn about services, and contact the team with technical questions.",
    tech: "WordPress",
    copy: "Calon pelanggan dapat menelusuri produk otomasi, mengenal layanan perusahaan, lalu menghubungi tim untuk bertanya tentang kebutuhan teknis.",
  },
  {
    name: "VoST",
    type: "Aplikasi olahraga",
    image: "VoST.jpg",
    enType: "Sports app",
    enCopy:
      "Volleyball scorekeepers can update scores, manage lineups, and export match results to PDF and Excel.",
    tech: "Flutter · SQLite",
    copy: "Pencatat pertandingan voli bisa memperbarui skor, mengatur susunan pemain, lalu mengekspor hasil pertandingan ke PDF dan Excel.",
  },
];

export default function Showcase({ plan }: { plan: () => void }) {
  const { t } = useLanguage();
  const work = portfolio.map((item) => ({
    ...item,
    type: t(item.type, item.enType),
    copy: t(item.copy, item.enCopy),
  }));
  const [selected, select] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  function move(delta: number) {
    const row = track.current!;
    const width = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    const end = row.scrollWidth - row.clientWidth;
    const pos = row.scrollLeft;
    row.scrollTo({
      left: delta > 0 && pos >= end - 2 ? 0 : delta < 0 && pos <= 2 ? end : pos + width * delta,
    });
  }
  function preview(index: number) {
    const project = work[index];
    return (
      <div className={"preview art-" + index}>
        <Image
          src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/work/" + project.image}
          alt={project.name + " · " + project.type}
          width={1440}
          height={960}
        />
      </div>
    );
  }
  const current = selected !== null ? work[selected] : null;
  return (
    <section id="projects" aria-labelledby="portfolio-title" className="wrap works">
      <div className="section-head">
        <h2 id="portfolio-title">
          <Icon name="gallery" />
          {t("Karya pilihan", "Selected work")}
        </h2>
        <div className="arrows">
          <span aria-live="polite">
            0{page + 1}
            <b>–0{Math.min(page + 3, work.length)}</b> <em>/ 0{work.length}</em>
          </span>
          <button
            className="round"
            aria-label={t("Karya sebelumnya", "Previous project")}
            onClick={() => move(-1)}
          >
            <Icon name="back" />
          </button>
          <button
            className="round"
            aria-label={t("Karya berikutnya", "Next project")}
            onClick={() => move(1)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div
        className="reel"
        id="gallery"
        ref={track}
        onScroll={(e) => {
          const row = e.currentTarget;
          const distance =
            row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
          setPage(Math.round(row.scrollLeft / distance));
        }}
      >
        {work.map((project, index) => (
          <button className="project" key={project.name} onClick={() => select(index)}>
            {preview(index)}
            <span className="caption">
              <strong>{project.name}</strong>
              <Icon name="up" />
            </span>
            <span>{project.type}</span>
          </button>
        ))}
      </div>
      {current && selected !== null && (
        <Panel title={t("Karya tim Indicara", "Work by our team")} close={() => select(null)}>
          <div className="detail" key={current.name}>
            {preview(selected)}
            <h3>{current.name}</h3>
            <small>
              {current.type} · {current.tech}
            </small>
            <p>{current.copy}</p>
          </div>
          <div className="actions">
            <button
              className="pill primary"
              onClick={() => {
                select(null);
                plan();
              }}
            >
              {t("Rancang pesanan", "Plan my order")} <Icon name="plan" />
            </button>
            <button
              className="round"
              aria-label={t("Detail sebelumnya", "Previous details")}
              onClick={() => select((selected + work.length - 1) % work.length)}
            >
              <Icon name="back" />
            </button>
            <button
              className="round"
              aria-label={t("Detail berikutnya", "Next details")}
              onClick={() => select((selected + 1) % work.length)}
            >
              <Icon name="right" />
            </button>
          </div>
        </Panel>
      )}
    </section>
  );
}
