import Link from "next/link";

export default function Navbar() {
  return (
    <header className="mast">
      <nav className="wrap" aria-label="Navigasi utama">
        <Link href="/" className="logo">INDI<span>CARA</span></Link>
        <div className="links">
          <Link href="/#projects">Karya</Link>
          <Link href="/#services">Layanan</Link>
          <Link href="/#team">Tim</Link>
        </div>
        <Link href="/#contact" className="action">Hubungi kami</Link>
      </nav>
    </header>
  );
}
