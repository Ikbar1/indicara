"use client";
import { useLanguage } from "@/components/language";
import Container from "@/components/container";

export default function LazuardiPage() {
  const { t } = useLanguage();
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

  return (
    <section className="py-14">
      <Container>
        <div className="grid gap-8 md:grid-cols-3">
          {/* LEFT: Foto + kontak */}
          <aside className="col-span-1">
            <div className="card p-6 text-center">
              <div className="mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full bg-white/5">
                <span aria-hidden="true" className="grid h-full place-items-center text-4xl font-bold">
                  LD
                </span>
              </div>

              <h2 className="mb-1 text-2xl font-semibold">Lazuardi Dimas Prasetyo</h2>
              <p className="text-sm text-gray-300">
                {t("Manajemen • Pemasaran Digital • UI/UX", "Management • Digital Marketing • UI/UX")}
              </p>

              <div className="mt-4 flex flex-col gap-2 text-sm">
                <a
                  href={`${base}/cv/lazuardi_cv.pdf`}
                  download="lazuardi_cv.pdf"
                  className="rounded-md bg-brand-red px-3 py-2 text-center font-medium hover:bg-brand-red/90"
                >
                  {t("Unduh CV (PDF)", "Download CV (PDF)")}
                </a>
                <a href="mailto:lazuardidimas@upi.edu" className="text-gray-200 hover:text-brand-red">
                  lazuardidimas@upi.edu
                </a>
                <p className="text-xs text-gray-400 mt-3">
                  {t("Bandung / Bogor, Jawa Barat", "Bandung / Bogor, West Java")}
                </p>
                <a
                  href="https://linkedin.com/in/lazuardidimasprasetyo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-300 hover:text-brand-red"
                >
                  {t("LinkedIn / Portofolio", "LinkedIn / Portfolio")}
                </a>
              </div>
            </div>
          </aside>

          {/* RIGHT: Konten utama */}
          <div className="col-span-2 space-y-6">
            {/* Summary */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold">{t("Ringkasan", "About me")}</h3>
              <p className="mt-3 text-gray-300">
                {t(
                  "Saya membantu menyusun materi media sosial, mendesain poster dan presentasi, serta merapikan surat dan dokumen. Latar belakang saya di manajemen, pemasaran digital, dan desain UI/UX.",
                  "I create social content, design posters and presentations, and polish letters and documents. My background is in management, digital marketing, and UI/UX design.",
                )}
              </p>
            </div>

            {/* Experience / Projects */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold">{t("Proyek & Pengalaman", "Projects & experience")}</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-300">
                <li>
                  <strong>{t("Freelance (Jun 2024 - Sekarang)", "Freelance (Jun 2024 – present)")}</strong>
                  <br />
                  {t(
                    "Graphic designer — menyelesaikan 50+ project, mahir Figma & Canva.",
                    "Graphic designer with 50+ completed projects using Figma and Canva.",
                  )}
                </li>
                <li>
                  <strong>
                    {t(
                      "MicroMentor — Mentor (Nov 2022 - Sekarang)",
                      "MicroMentor — Mentor (Nov 2022 – present)",
                    )}
                  </strong>
                  <br />
                  {t(
                    "Mentoring 3+ UMKM pada strategi bisnis & digital presence.",
                    "Mentored 3+ small businesses on strategy and online presence.",
                  )}
                </li>
                <li>
                  <strong>
                    {t(
                      "Manifest — Senior Editor (May 2022 - May 2024)",
                      "Manifest — Senior Editor (May 2022 – May 2024)",
                    )}
                  </strong>
                  <br />
                  {t(
                    "Mengelola e-magazine; menghasilkan engagement 10k+ dan 30+ publikasi.",
                    "Managed a digital magazine with 30+ publications and 10,000+ engagements.",
                  )}
                </li>
                <li>
                  <strong>Daegun Mang Aip — UI/UX Designer (Sep 2022 - Dec 2022)</strong>
                  <br />
                  {t(
                    "Desain UI/UX aplikasi mobile & pembuatan DFD untuk penguatan UMKM digital.",
                    "Designed mobile interfaces and created data flow diagrams for small businesses.",
                  )}
                </li>
                <li>
                  <strong>HappoHappySoap — Social Media Specialist (Feb 2022 - Jun 2022)</strong>
                  <br />
                  {t(
                    "Membuat content planner dan kampanye media sosial bersama tim sales & marketing.",
                    "Planned social media content and campaigns with sales and marketing teams.",
                  )}
                </li>
              </ul>
            </div>

            {/* Organization */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold">
                {t("Pengalaman Organisasi", "Leadership & volunteering")}
              </h3>
              <p className="mt-3 text-sm text-gray-300">
                {t(
                  "Banyak pengalaman kepanitiaan & kepemimpinan di IMAGE UPI: Manager Design Bureau Sponsorship, Coordinator of Multimedia, staff komunikasi — sukses mengelola tim, proposal sponsor, dan meningkatkan followers & engagement akun kampus.",
                  "At IMAGE UPI I managed sponsorship design, coordinated multimedia work, and worked in communications. I also led teams, prepared sponsorship proposals, and grew event engagement on social media.",
                )}
              </p>
            </div>

            {/* Education & Skills */}
            <div className="card p-6 grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold">{t("Pendidikan", "Education")}</h3>
                <p className="mt-3 text-sm text-gray-300">
                  {t(
                    "Universitas Pendidikan Indonesia — S1 Manajemen (Aug 2021 – Oct 2025). IPK: 3.89/4.00.",
                    "Universitas Pendidikan Indonesia — Bachelor’s in Management (Aug 2021 – Oct 2025). GPA 3.89/4.00.",
                  )}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold">{t("Keahlian & Prestasi", "Skills & achievements")}</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-300">
                  <li>
                    {t(
                      "Desain grafis (Figma, Canva) • UI/UX (menengah)",
                      "Graphic design (Figma, Canva) • UI/UX (intermediate)",
                    )}
                  </li>
                  <li>
                    {t(
                      "Strategi media sosial dan perencanaan konten",
                      "Social media strategy and content planning",
                    )}
                  </li>
                  <li>
                    {t("Fotografi dan penyuntingan video dasar", "Photography and basic video editing")}
                  </li>
                  <li>
                    {t(
                      "Pencapaian: Top 10 Finalist Business Plan, peserta Olimpiade Ekonomi, dsb.",
                      "Top 10 finalist in a business plan competition and participant in economics olympiads.",
                    )}
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <a href={base + "/#team"} className="rounded-md bg-white/10 px-4 py-2 hover:bg-white/15">
                {t("Kembali ke Tim", "Back to the team")}
              </a>
              <a
                href="mailto:lazuardidimas@upi.edu"
                className="rounded-md bg-brand-red px-4 py-2 hover:bg-brand-red/90"
              >
                {t("Hubungi Lazuardi", "Contact Lazuardi")}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
