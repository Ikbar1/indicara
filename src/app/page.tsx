import Link from "next/link";
import Showcase from "@/components/showcase";

const services = [
  ["Website usaha dan katalog", "Tampilkan produk, harga, lokasi, dan jam buka. Pelanggan bisa memilih produk lalu mengirim pertanyaan lewat WhatsApp."],
  ["Website sekolah dan yayasan", "Satukan profil, berita, galeri, dan panduan pendaftaran. Tim Anda bisa memperbarui informasi lewat halaman pengelola."],
  ["Aplikasi untuk kerja sehari-hari", "Ceritakan pekerjaan yang masih dicatat manual. Kami bisa merancang aplikasi untuk mencatat transaksi, mengelola stok, atau menyusun laporan."],
];

export default function HomePage() {
  return (
    <div className="studio">
      <section className="wrap intro" id="projects">
        <div className="pitch">
          <h1>Bingung mulai dari mana? Cerita dulu ke Indicara.</h1>
          <p>Mau pelanggan lebih mudah melihat produk Anda? Atau ingin orang tua bisa menemukan info pendaftaran sekolah tanpa harus bertanya satu per satu?</p>
          <p>Ceritakan apa yang sering bikin repot. Kami bantu cari caranya, lalu buatkan website atau aplikasi yang sesuai.</p>
          <a className="action" href="#contact">Ceritakan kebutuhan Anda</a>
          <a className="sample" href="#gallery">Lihat hasil kerja kami</a>
        </div>
        <Showcase />
      </section>
      <section id="services" className="services">
        <div className="wrap split">
          <h2>Ini caranya kami bisa membantu.</h2>
          <div>{services.map(([title, description]) => (
            <article key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}</div>
        </div>
      </section>
      <section className="wrap split process" id="process">
        <h2>Kalau kerja bareng kami, prosesnya gimana?</h2>
        <div>
          <ol>
            <li><h3>Ceritakan kebutuhan Anda</h3><p>Siapa yang akan memakai website atau aplikasi ini? Apa yang paling sering mereka tanyakan atau kerjakan?</p></li>
            <li><h3>Kita sepakati biaya dan jadwal</h3><p>Kami tuliskan fitur, jadwal, dan jumlah revisi yang termasuk dalam harga. Anda juga bisa melihat biaya domain dan hosting secara terpisah.</p></li>
            <li><h3>Coba bersama tim Anda</h3><p>Sebelum tayang, coba buka dari ponsel atau komputer. Beri tahu kami bagian mana yang masih terasa membingungkan.</p></li>
            <li><h3>Terima akses dan panduan</h3><p>Kami tunjukkan cara memperbarui konten dan kami serahkan akses yang Anda perlukan. Kita juga sepakati bantuan yang Anda butuhkan setelah website atau aplikasi siap dipakai.</p></li>
          </ol>
        </div>
      </section>
      <section id="team" className="wrap split people">
        <h2>Tim Indicara</h2>
        <div>
          <p>Di Indicara, kami punya latar belakang di bidang pemrograman, desain, pemasaran, dan bahasa. Saat Anda menghubungi kami, Ikbar yang akan menyambut dan mendengarkan cerita Anda.</p>
          <p>Galeri di atas menampilkan karya anggota tim. Lihat portofolio dan profil masing-masing untuk mengenal pengalaman mereka.</p>
          <div className="members"><a href="https://ikbar1.github.io/">Ikbar ↗</a><Link href="/team/lazuardi">Lazuardi</Link><Link href="/team/syena">Syena</Link><span>Akhnaf</span><span>Edwar</span></div>
        </div>
      </section>
      <section id="contact" className="inbox">
        <div className="wrap split">
          <h2>Yuk, cerita ke Ikbar.</h2>
          <div>
            <p>Belum tahu fitur apa yang dibutuhkan? Mulai saja dengan cerita singkat tentang usaha atau sekolah Anda dan satu hal yang ingin dipermudah.</p>
            <a className="action" href="mailto:workwithikbar@gmail.com?subject=Diskusi%20proyek%20Indicara&body=Halo%20Ikbar%2C%0A%0ANama%20usaha%20atau%20sekolah%3A%20%0AHal%20yang%20ingin%20saya%20permudah%3A%20">Kirim email ke Ikbar</a>
            <p>workwithikbar@gmail.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}
