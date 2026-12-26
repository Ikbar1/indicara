import Link from "next/link";
import Showcase from "@/components/showcase";

const services = [
  ["Website usaha dan katalog", "Tampilkan produk, harga, lokasi, dan jam buka. Pelanggan bisa memilih produk lalu mengirim pertanyaan lewat WhatsApp."],
  ["Website sekolah dan yayasan", "Satukan profil, berita, galeri, dan panduan pendaftaran. Tim Anda bisa memperbarui informasi lewat halaman pengelola."],
  ["Aplikasi operasional", "Ceritakan pekerjaan yang masih dicatat manual. Kami bisa merancang aplikasi untuk mencatat transaksi, mengelola stok, atau menyusun laporan."],
];

export default function HomePage() {
  return (
    <div className="studio">
      <section className="wrap intro" id="projects">
        <div className="pitch">
          <h1>Website dan aplikasi untuk usaha dan sekolah.</h1>
          <p>Kami tim Indicara. Kami membantu pemilik usaha menampilkan produk, sekolah membuka pendaftaran, dan staf mengelola pekerjaan sehari-hari.</p>
          <a className="action" href="#contact">Diskusikan proyek</a>
          <a className="sample" href="#services">Lihat layanan</a>
        </div>
        <Showcase />
      </section>
      <section id="services" className="services">
        <div className="wrap split">
          <h2>Apa yang Anda butuhkan?</h2>
          <div>{services.map(([title, description]) => (
            <article key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}</div>
        </div>
      </section>
      <section className="wrap split process" id="process">
        <h2>Dari obrolan awal sampai serah terima</h2>
        <div>
          <ol>
            <li><h3>Ceritakan kebutuhan Anda</h3><p>Siapa yang akan memakai website atau aplikasi ini? Apa yang paling sering mereka tanyakan atau kerjakan?</p></li>
            <li><h3>Sepakati biaya dan jadwal</h3><p>Kami merinci halaman, fitur, batas revisi, dan waktu pengerjaan dalam penawaran. Biaya rutin seperti domain dan hosting dicantumkan terpisah.</p></li>
            <li><h3>Coba bersama tim Anda</h3><p>Anda bisa meninjau desain dan mencoba alur utama di ponsel atau komputer sebelum peluncuran.</p></li>
            <li><h3>Terima akses dan panduan</h3><p>Saat serah terima, kami membahas cara memperbarui konten, akses yang Anda pegang, dan dukungan yang disepakati.</p></li>
          </ol>
        </div>
      </section>
      <section id="team" className="wrap split people">
        <h2>Tim Indicara</h2>
        <div>
          <p>Kami bekerja bersama di bidang pengembangan perangkat lunak, desain, pemasaran, dan bahasa. Ikbar menjadi kontak awal untuk membahas proyek Anda.</p>
          <p>Galeri di atas menampilkan karya anggota tim. Lihat portofolio dan profil masing-masing untuk mengenal pengalaman mereka.</p>
          <div className="members"><a href="https://ikbar1.github.io/">Ikbar ↗</a><Link href="/team/lazuardi">Lazuardi</Link><Link href="/team/syena">Syena</Link><span>Akhnaf</span><span>Edwar</span></div>
        </div>
      </section>
      <section id="contact" className="inbox">
        <div className="wrap split">
          <h2>Mau mulai dari mana?</h2>
          <div>
            <p>Kirim nama usaha atau sekolah Anda, apa yang ingin dipermudah, dan kapan Anda membutuhkannya. Kalau ada contoh website yang Anda suka, sertakan tautannya.</p>
            <a className="action" href="mailto:workwithikbar@gmail.com?subject=Diskusi%20proyek%20Indicara&body=Halo%20Ikbar%2C%0A%0ANama%20usaha%20atau%20sekolah%3A%20%0AKebutuhan%3A%20%0ATarget%20waktu%3A%20">Kirim email ke Ikbar</a>
            <p>workwithikbar@gmail.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}
