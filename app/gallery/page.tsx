import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Gallery | Aruna Xerox",
};

export default function Gallery() {
  return (
    <>
      <section className="hero container">
        <Reveal>
          <h1 className="outline-text">Our Work</h1>
          <p className="solid-text">Explore examples of our quality services.</p>
          <p className="body-text">Quality work delivered every day for our valued customers.</p>
        </Reveal>
      </section>

      <section className="section container" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="minimal-grid">
          <Reveal delay={0.1}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/gallery_xerox.png" alt="Xerox Services" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3>Premium Xerox Services</h3>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={0.2}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/gallery_color.png" alt="Color Printing" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3>Vibrant Color Printing</h3>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={0.3}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/gallery_binding.png" alt="Spiral Binding" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3>Professional Spiral Binding</h3>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={0.4}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/gallery_camera.png" alt="Passport Photos" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3>Instant Passport Photos</h3>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={0.1}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/print.png" alt="Document Services" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3>Quality Document Services</h3>
              </div>
            </div>
          </Reveal>
          
          <Reveal delay={0.2}>
            <div className="minimal-card" style={{ padding: 0, overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/shop.png" alt="Business Printing" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3>Our Setup</h3>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
