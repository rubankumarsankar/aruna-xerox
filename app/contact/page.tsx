import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Contact | Aruna Xerox",
};

export default function Contact() {
  return (
    <>
      <section className="hero container">
        <Reveal>
          <h1 className="outline-text">Contact Us</h1>
          <p className="solid-text">We are here to help with all your printing needs.</p>
          
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <a href="tel:+910000000000" className="line-link">Call: +91 XXXXXXXXXX</a>
            <a href="https://wa.me/910000000000" className="line-link">WhatsApp: +91 XXXXXXXXXX</a>
          </div>
        </Reveal>
      </section>

      <section className="section container" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="minimal-grid">
          
          <Reveal delay={0.1}>
            <div className="minimal-card">
              <h3>Address</h3>
              <p>Aruna Xerox & Services<br/>Pudupet Road, Tirupattur Bazaar<br/>Tirupattur, Tamil Nadu</p>
              <a href="#" className="line-link">Get Directions</a>
            </div>
          </Reveal>
          
          <Reveal delay={0.2}>
            <div className="minimal-card">
              <h3>Working Hours</h3>
              <p style={{ marginBottom: '0.5rem', color: '#fff' }}>Monday – Friday</p>
              <p>6:30 AM – 9:15 PM</p>
              <br/>
              <p style={{ marginBottom: '0.5rem', color: '#fff' }}>Saturday</p>
              <p>6:15 AM – 9:15 PM</p>
              <br/>
              <p style={{ marginBottom: '0.5rem', color: '#fff' }}>Sunday</p>
              <p>6:15 AM – 12:30 PM</p>
            </div>
          </Reveal>
          
        </div>
      </section>

      <Reveal>
        <section className="full-image-section">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/shop.png" alt="Aruna Xerox Shop Front" />
        </section>
      </Reveal>
    </>
  );
}
