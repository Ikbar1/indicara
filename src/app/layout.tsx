import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'INDICARA — Jasa Pembuatan Website dan Aplikasi',
  description: 'Tim Indicara membuat website usaha, katalog produk, portal sekolah, dan aplikasi operasional. Lihat karya anggota tim dan diskusikan kebutuhan Anda.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body id="top">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
