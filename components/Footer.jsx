import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-logo">ARUNA XEROX</div>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <p className="body-text" style={{ margin: '0 auto', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} Aruna Xerox. All Rights Reserved. Tirupattur, Tamil Nadu.
        </p>
      </div>
    </footer>
  );
}
