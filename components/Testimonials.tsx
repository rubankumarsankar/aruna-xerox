"use client";

import { motion } from "framer-motion";

const testimonials = [
  { name: "Rahul S.", text: "Best place for bulk project printing! They are super fast and the quality is top-notch." },
  { name: "Meena K.", text: "Needed urgent spiral binding before my college submission. Aruna Xerox saved my life. Extremely affordable!" },
  { name: "Karthik", text: "The new color laser printer quality is insane. Printed my business brochures here and they look premium." },
];

export default function Testimonials() {
  return (
    <section className="section bg-black relative" style={{ overflow: "hidden" }}>
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="outline-text-sm"
          style={{ marginBottom: '3rem' }}
        >
          Customer Reviews
        </motion.h2>
        <div className="minimal-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="minimal-card"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '2rem' }}
            >
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '1.5rem', opacity: 0.8 }}>"{t.text}"</p>
              <h4 style={{ fontWeight: 'bold', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>— {t.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
