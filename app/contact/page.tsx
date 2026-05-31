"use client";

import Reveal from "@/components/Reveal";
import { useForm } from "react-hook-form";

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data: any) => {
    // Basic mailto implementation since we don't have a backend setup yet.
    // In production, this would hit an API endpoint.
    console.log("Form Data:", data);
    const subject = `Website Inquiry: ${data.subject}`;
    const body = `Name: ${data.name}%0D%0AEmail: ${data.email}%0D%0AMessage:%0D%0A${data.message}`;
    window.location.href = `mailto:prabhakaran7772@gmail.com?subject=${subject}&body=${body}`;
    reset();
    alert("Message ready to send! Redirecting to your email client...");
  };

  return (
    <>
      <section className="hero container" style={{ paddingBottom: '2rem' }}>
        <Reveal type="skew">
          <h1 className="outline-text">Contact Us</h1>
        </Reveal>
        <Reveal type="spring" delay={0.2}>
          <p className="solid-text">We are here to help with all your printing needs.</p>
          
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <a href="tel:+919362115217" className="line-link">Call: +91 93621 15217</a>
            <a href="https://wa.me/919362115217" className="line-link">WhatsApp: +91 93621 15217</a>
            <a href="mailto:prabhakaran7772@gmail.com" className="line-link">Email: prabhakaran7772@gmail.com</a>
          </div>
        </Reveal>
      </section>

      <section className="section container" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          
          {/* Information Side */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Reveal type="skew" delay={0.1}>
              <div className="minimal-card" style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Visit Our Shop</h3>
                <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                  Aruna Xerox & Services<br/>
                  60, Pudupet Rd, opp. KVB Bank,<br/>
                  Tirupathur, Tamil Nadu 635601
                </p>
                <a href="https://maps.google.com/?q=60+Pudupet+Rd+opp+KVB+Bank+Tirupathur+Tamil+Nadu+635601" target="_blank" rel="noreferrer" className="line-link">Get Directions on Maps</a>
              </div>
            </Reveal>
            
            <Reveal type="skew" delay={0.2}>
              <div className="minimal-card" style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Working Hours</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', color: 'rgba(255,255,255,0.7)' }}>
                  <div>
                    <strong style={{ color: '#fff' }}>Monday – Friday</strong><br/>
                    6:30 AM – 9:15 PM
                  </div>
                  <div>
                    <strong style={{ color: '#fff' }}>Saturday</strong><br/>
                    6:15 AM – 9:15 PM
                  </div>
                  <div>
                    <strong style={{ color: '#fff' }}>Sunday</strong><br/>
                    6:15 AM – 12:30 PM
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form Side */}
          <Reveal type="zoom" delay={0.3}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '3rem', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <h3 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Send a Message</h3>
              <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name *"
                    {...register("name", { required: true })}
                    className="form-input"
                  />
                  {errors.name && <span className="error-text">Name is required</span>}
                </div>
                
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email *"
                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                    className="form-input"
                  />
                  {errors.email && <span className="error-text">Valid email is required</span>}
                </div>

                <div>
                  <input 
                    type="text" 
                    placeholder="Subject (e.g. Bulk Printing Inquiry)"
                    {...register("subject", { required: true })}
                    className="form-input"
                  />
                  {errors.subject && <span className="error-text">Subject is required</span>}
                </div>

                <div>
                  <textarea 
                    placeholder="Your Message *"
                    rows={4}
                    {...register("message", { required: true })}
                    className="form-input"
                    style={{ resize: 'vertical' }}
                  ></textarea>
                  {errors.message && <span className="error-text">Message is required</span>}
                </div>

                <button type="submit" className="form-submit">
                  Send Message
                </button>
              </form>
            </div>
          </Reveal>

        </div>
      </section>

      <Reveal type="zoom">
        <section className="full-image-section">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/shop.png" alt="Aruna Xerox Shop Front" style={{ height: '60vh' }} />
        </section>
      </Reveal>

      {/* Form CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        .form-input {
          width: 100%;
          padding: 1rem;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          font-family: inherit;
          font-size: 1rem;
          outline: none;
          transition: all 0.3s ease;
        }
        .form-input:focus {
          border-color: rgba(255,255,255,0.5);
          background: rgba(255,255,255,0.05);
        }
        .form-submit {
          padding: 1.2rem;
          background: white;
          color: black;
          font-family: inherit;
          font-weight: 700;
          font-size: 1.1rem;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .form-submit:hover {
          background: rgba(255,255,255,0.8);
          transform: translateY(-2px);
        }
        .error-text {
          color: #ff3366;
          font-size: 0.85rem;
          margin-top: 0.5rem;
          display: block;
        }
      `}} />
    </>
  );
}
