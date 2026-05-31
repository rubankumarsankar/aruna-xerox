"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "Do you offer bulk printing discounts?", a: "Yes! We offer special discounted rates for college projects, office reports, and bulk flyer printing." },
  { q: "How fast is your spiral binding?", a: "Most spiral binding jobs are completed within 5-10 minutes while you wait." },
  { q: "Can I send files via WhatsApp or Email?", a: "Absolutely! You can send your documents directly to our WhatsApp number and collect them when ready." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section">
      <div className="container">
        <h2 className="outline-text-sm" style={{ marginBottom: '3rem' }}>FAQ</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem 0' }}>
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', color: 'white', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'none', textAlign: 'left' }}
              >
                {faq.q}
                <span>{openIndex === i ? '−' : '+'}</span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={{ paddingTop: '1rem', color: 'rgba(255,255,255,0.7)' }}>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
