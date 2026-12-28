import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { LanguageProvider } from "@/components/language";

export const metadata: Metadata = {
  title: "INDICARA — Desain, Bahasa, Pendidikan & Teknologi",
  description:
    "Pesan desain poster, presentasi, video AI, terjemahan, bimbingan belajar, pemasaran digital hingga website dan sistem khusus untuk UMKM dan institusi. Diskusikan anggaran Anda dengan Indicara.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body id="top">
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
