import Reveal from "@/components/Reveal";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Services | Aruna Xerox",
  description: "Explore our premium printing, spiral binding, xerox, lamination, and passport photo services in Tirupattur.",
};

const services = [
  {
    title: "Premium Color Printing",
    description: "High-quality laser printing for portfolios, business proposals, and stunning marketing materials.",
    features: ["A4 & A3 Sizes", "Glossy & Matte Finishes", "Brochures & Flyers", "Business Visiting Cards"],
    image: "/assets/images/svc_color.png"
  },
  {
    title: "Project & Spiral Binding",
    description: "Professional binding services tailored for college students, researchers, and corporate reports.",
    features: ["Spiral Binding", "Soft Cover Binding", "Hard Cover Thesis", "Custom Transparent Covers"],
    image: "/assets/images/svc_binding.png"
  },
  {
    title: "School Books & Guides",
    description: "Complete printing and binding solutions for educational materials, textbooks, and study guides.",
    features: ["Bulk Textbooks", "Study Materials", "Syllabus Guides", "Question Banks"],
    image: "/assets/images/svc_school_books.png"
  },
  {
    title: "Xerox & Bulk Copying",
    description: "Lightning-fast and highly affordable document duplication for schools, businesses, and individuals.",
    features: ["B&W Photocopies", "Double-Sided Printing", "Legal & Letter Sizes", "Instant Delivery"],
    image: "/assets/images/svc_xerox.png"
  },
  {
    title: "ID & Lamination",
    description: "Protect your most valuable documents, certificates, and ID cards with our premium lamination.",
    features: ["A4 Certificate Lamination", "A3 Poster Lamination", "ID Card Sizing", "Matte/Gloss Options"],
    image: "/assets/images/svc_lamination.png"
  },
  {
    title: "Passport Photos",
    description: "Studio-quality passport and visa photographs with instant processing and printing.",
    features: ["Visa Specifications", "Matte Photo Paper", "Instant 5-Min Print", "Digital Copy Available"],
    image: "/assets/images/svc_passport.png"
  }
];

export default function Services() {
  return (
    <>
      <section className="hero container" style={{ paddingBottom: '4rem' }}>
        <Reveal type="skew">
          <h1 className="outline-text">Services</h1>
        </Reveal>
        <Reveal type="spring" delay={0.2}>
          <p className="solid-text">Premium quality solutions for all your printing needs.</p>
        </Reveal>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={index} 
                style={{ 
                  display: 'flex', 
                  flexDirection: isEven ? 'row' : 'row-reverse',
                  alignItems: 'center',
                  gap: '4rem',
                  borderBottom: index === services.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)',
                  paddingBottom: index === services.length - 1 ? '0' : '6rem'
                }}
                className="service-row"
              >
                {/* Image Side */}
                <div style={{ flex: '1 1 50%' }}>
                  <Reveal type="zoom" delay={0.1}>
                    <div className="minimal-card" style={{ padding: 0, overflow: 'hidden', background: 'rgba(255,255,255,0.02)' }}>
                      <Image 
                        src={service.image} 
                        alt={service.title} 
                        width={800} 
                        height={600} 
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                      />
                    </div>
                  </Reveal>
                </div>

                {/* Content Side */}
                <div style={{ flex: '1 1 50%' }}>
                  <Reveal type="skew" delay={0.2}>
                    <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.1 }}>{service.title}</h2>
                    <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>
                      {service.description}
                    </p>
                    <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', listStyle: 'none', padding: 0 }}>
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
                          <span style={{ color: 'white' }}>+</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-black container" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4rem', textAlign: 'center' }}>
        <Reveal type="flip">
          <h2 className="outline-text-sm" style={{ marginBottom: '2rem' }}>Ready to Print?</h2>
        </Reveal>
        <Reveal type="standard" delay={0.2}>
          <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            Send us your documents directly on WhatsApp and skip the waiting line. Collect your high-quality prints instantly.
          </p>
          <a href="https://wa.me/910000000000" className="line-link" style={{ fontSize: '1.5rem' }}>
            Send Files via WhatsApp →
          </a>
        </Reveal>
      </section>

      {/* Basic responsive styles for the alternating rows */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .service-row {
            flex-direction: column !important;
            gap: 2rem !important;
          }
        }
      `}} />
    </>
  );
}
