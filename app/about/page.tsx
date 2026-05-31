import Reveal from "@/components/Reveal";
import RotatingBadge from "@/components/RotatingBadge";
import Marquee from "@/components/Marquee";
import Link from "next/link";

export const metadata = {
  title: "About Us | Aruna Xerox",
};

export default function About() {
  return (
    <>
      <section className="hero container">
        <Reveal>
          <h1 className="outline-text">About Us</h1>
          <p className="solid-text">There&apos;s more to us than just creating beautiful prints.</p>
          
          <p className="body-text">For more than {new Date().getFullYear() - 2013} years, Aruna Xerox has proudly served the Tirupattur community with reliable and professional printing services.</p>
          <p className="body-text">What started as a small Xerox center has grown into a trusted destination for students, government employees, professionals, businesses, and families seeking quality document solutions.</p>
          
          <div style={{ marginTop: '2rem' }}>
            <Link href="/contact" className="line-link">Work With Us</Link>
          </div>
        </Reveal>
        
        <RotatingBadge text="• TAMIL NADU PROUD • WE LIVE IN THE DETAILS " />
      </section>

      <Reveal delay={0.2} direction="scale">
        <Marquee text="• YOUR TRUSTED XEROX PARTNER • SERVING TIRUPATTUR SINCE 2016" />
      </Reveal>

      <section className="section container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <Reveal direction="left">
            <div style={{ overflow: 'hidden' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/iso_shop.png" alt="Isometric Shop Layout" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
            </div>
          </Reveal>
          <Reveal direction="right">
            <div>
              <h2 className="outline-text-sm">Mission</h2>
              <h3 className="solid-text">&quot;Deliver quality service, save customer time, and build lasting trust in our community.&quot;</h3>
              <p className="body-text">We continuously improve our services and technology to ensure every customer receives the best experience possible. From state-of-the-art Xerox machines to high-speed internet applications, we bring the best of both worlds to our authentic Tamil Nadu shop.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal direction="scale">
        <section className="full-image-section">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/iso_hero.png" alt="Isometric Office Printers" />
        </section>
      </Reveal>
    </>
  );
}
