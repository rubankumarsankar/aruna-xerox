import Reveal from "@/components/Reveal";
import RotatingBadge from "@/components/RotatingBadge";
import Marquee from "@/components/Marquee";
import ServiceIcon from "@/components/ServiceIcon";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero container">
        <Reveal type="skew">
          <h1 className="outline-text">Aruna<br/>Xerox</h1>
        </Reveal>
        <Reveal type="spring" delay={0.1}>
          <p className="solid-text">Trusted Printing & Xerox Services in Tirupattur Since 2013.</p>
        </Reveal>
          
          <p className="body-text">
            For over {new Date().getFullYear() - 2013} years, Aruna Xerox has been helping students, professionals, businesses, and families with fast, affordable, and high-quality printing services. Your One-Stop Solution for Xerox, Printing, Lamination & Document Services.
          </p>
          
          <div style={{ marginTop: '2rem' }}>
            <a href="https://wa.me/919362115217" className="line-link">Send PDF on WhatsApp & Collect Print</a>
          </div>
        
        <RotatingBadge />
      </section>

      {/* Marquee Divider */}
      <Reveal type="skew" delay={0.2}>
        <Marquee text="• AUTHENTIC TAMIL NADU SHOP • PREMIUM PRINTING • FAST SERVICE" />
      </Reveal>

      {/* Full Width Image Section */}
      <Reveal type="zoom">
        <section className="full-image-section">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/iso_hero.png" alt="Isometric Office Printers" />
        </section>
      </Reveal>

      {/* Mission Base Section */}
      <section className="section container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <Reveal type="skew">
            <div>
              <h2 className="outline-text-sm">Our<br/>Mission</h2>
              <h3 className="solid-text" style={{ fontSize: '2rem' }}>Rooted in Tamil Nadu, serving our community with pride.</h3>
              <p className="body-text">
                Our mission is simple: to provide the highest quality document services while saving our customers time. We believe that every print, from a student&apos;s project to a business&apos;s legal document, deserves premium care and attention to detail.
              </p>
            <Reveal type="zoom" delay={0.3}>
            <div style={{ marginTop: '2rem' }}>
              <Link href="/services" className="line-link">Explore Services</Link>
            </div>
          </Reveal>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div style={{ overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/iso_shop.png" alt="Isometric Shop Layout" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Section */}
      <section className="section container" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <Reveal>
          <h2 className="outline-text-sm">Services</h2>
        </Reveal>
        <div className="minimal-grid">
          <Reveal delay={0.1}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/assets/images/svc_xerox.png" style={{ width: '100%', height: '220px', objectFit: 'cover', borderBottom: '1px solid rgba(255,255,255,0.1)' }} alt="Xerox Isometric" />
              <div style={{ padding: '1.5rem' }}><h3>Xerox & Photocopy</h3><p>High-quality black and white and color photocopy services for students, offices, and businesses.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/assets/images/svc_color.png" style={{ width: '100%', height: '220px', objectFit: 'cover', borderBottom: '1px solid rgba(255,255,255,0.1)' }} alt="Color Print Isometric" />
              <div style={{ padding: '1.5rem' }}><h3>Color Printing</h3><p>Sharp and vibrant color printing for projects, certificates, presentations, and promotional materials.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/assets/images/svc_document.png" style={{ width: '100%', height: '220px', objectFit: 'cover', borderBottom: '1px solid rgba(255,255,255,0.1)' }} alt="Document Print Isometric" />
              <div style={{ padding: '1.5rem' }}><h3>Document Printing</h3><p>Print PDF files, resumes, assignments, project reports, and office documents with excellent quality.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/assets/images/svc_binding.png" style={{ width: '100%', height: '220px', objectFit: 'cover', borderBottom: '1px solid rgba(255,255,255,0.1)' }} alt="Binding Isometric" />
              <div style={{ padding: '1.5rem' }}><h3>Project Binding</h3><p>Professional project and spiral binding for college students, reports, records, and presentations.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/assets/images/svc_lamination.png" style={{ width: '100%', height: '220px', objectFit: 'cover', borderBottom: '1px solid rgba(255,255,255,0.1)' }} alt="Lamination Isometric" />
              <div style={{ padding: '1.5rem' }}><h3>Lamination</h3><p>Protect your important certificates, ID cards, photographs, and documents with durable lamination.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/assets/images/svc_passport.png" style={{ width: '100%', height: '220px', objectFit: 'cover', borderBottom: '1px solid rgba(255,255,255,0.1)' }} alt="Passport Isometric" />
              <div style={{ padding: '1.5rem' }}><h3>Passport Size Photos</h3><p>Instant passport photos for visa, government applications, jobs, and educational purposes.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/assets/images/svc_school_books.png" style={{ width: '100%', height: '220px', objectFit: 'cover', borderBottom: '1px solid rgba(255,255,255,0.1)' }} alt="School Books Isometric" />
              <div style={{ padding: '1.5rem' }}><h3>School Books & Guides</h3><p>Wide variety of educational textbooks, study guides, and school materials for all grades.</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/assets/images/svc_business.png" style={{ width: '100%', height: '220px', objectFit: 'cover', borderBottom: '1px solid rgba(255,255,255,0.1)' }} alt="Business Printing Isometric" />
              <div style={{ padding: '1.5rem' }}><h3>Business Printing</h3><p>Visiting cards, brochures, flyers, notices, invitations, and promotional printing.</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us & Image */}
      <section className="section container" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <Reveal direction="left">
          <h2 className="outline-text-sm">Why Us?</h2>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', marginTop: '4rem' }}>
          <Reveal direction="left">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/iso_printer.png" alt="Isometric Printer Blueprint" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </Reveal>
          <Reveal direction="right">
            <div>
              <div className="minimal-grid" style={{ marginTop: 0 }}>
                <Reveal delay={0.1}><div className="minimal-card"><h3>8+ Years Experience</h3><p>Trusted across Tirupattur.</p></div></Reveal>
                <Reveal delay={0.2}><div className="minimal-card"><h3>Fast Service</h3><p>Quick turnaround time.</p></div></Reveal>
                <Reveal delay={0.3}><div className="minimal-card"><h3>Affordable Pricing</h3><p>Quality at reasonable prices.</p></div></Reveal>
                <Reveal delay={0.4}><div className="minimal-card"><h3>Modern Equipment</h3><p>Advanced printing machines.</p></div></Reveal>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Testimonials />
      <FAQ />

      {/* Call to Action */}
      <Reveal>
        <section className="section container" style={{ textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '8rem' }}>
          <h2 className="outline-text-sm">Need Printing?</h2>
          <h3 className="solid-text" style={{ margin: '0 auto 2rem' }}>Visit Aruna Xerox today or send your files through WhatsApp for quick printing.</h3>
          
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+919362115217" className="line-link">Call Us Now</a>
            <a href="https://wa.me/919362115217" className="line-link">WhatsApp Your Files</a>
            <Link href="/contact" className="line-link">Visit Our Shop</Link>
          </div>
        </section>
      </Reveal>
    </>
  );
}
